import * as fs from 'fs';
import * as path from 'path';
import { DataSource } from 'typeorm';
import { Logger } from '@nestjs/common';

export class JsonSeederHelper {
  private logger: Logger;

  constructor(private readonly dataDir: string) {
    this.logger = new Logger('JsonSeederHelper');
  }

  async seedFromJson<T>(
    dataSource: DataSource,
    entityName: string,
    jsonFileName: string,
    transformFn?: (data: any) => T | T[],
  ): Promise<void> {
    const filePath = path.join(this.dataDir, jsonFileName);

    if (!fs.existsSync(filePath)) {
      this.logger.warn(`JSON file not found: ${filePath}`);
      return;
    }

    try {
      const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const data = transformFn ? transformFn(jsonData) : jsonData;
      const repository = dataSource.getRepository(entityName);

      if (Array.isArray(data)) {
        await repository.save(data);
      } else {
        await repository.save(data);
      }

      this.logger.log(`Successfully seeded ${entityName} from ${jsonFileName}`);
    } catch (error) {
      this.logger.error(
        `Error seeding ${entityName} from ${jsonFileName}: ${error.message}`,
      );
      throw error;
    }
  }

  async clearFromJson(
    dataSource: DataSource,
    entityName: string,
  ): Promise<void> {
    try {
      const repository = dataSource.getRepository(entityName);
      await repository.delete({});
      this.logger.log(`Successfully cleared ${entityName}`);
    } catch (error) {
      this.logger.error(`Error clearing ${entityName}: ${error.message}`);
      throw error;
    }
  }
}
