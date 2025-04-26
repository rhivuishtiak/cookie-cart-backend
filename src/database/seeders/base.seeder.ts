import { DataSource } from 'typeorm';
import { Logger } from '@nestjs/common';

export interface ISeeder {
  seed(dataSource: DataSource): Promise<void>;
  clear(dataSource: DataSource): Promise<void>;
}

export abstract class BaseSeeder implements ISeeder {
  protected logger: Logger;

  protected constructor(protected readonly name: string) {
    this.logger = new Logger(name);
  }

  abstract seed(dataSource: DataSource): Promise<void>;
  abstract clear(dataSource: DataSource): Promise<void>;

  protected async runInTransaction(
    dataSource: DataSource,
    callback: () => Promise<void>,
  ): Promise<void> {
    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await callback();
      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.logger.error(`Error in ${this.name} seeder: ${error.message}`);
      if (error.stack) {
        this.logger.error(error.stack);
      }
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
