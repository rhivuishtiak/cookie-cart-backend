import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateCommonTables1714041600001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // attachment table
    await queryRunner.createTable(
      new Table({
        name: 'attachment',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'thumbnail', type: 'varchar', isNullable: true },
          { name: 'original', type: 'varchar', isNullable: true },
        ],
      }),
      true,
    );

    // locations table
    await queryRunner.createTable(
      new Table({
        name: 'locations',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'lat', type: 'decimal', precision: 10, scale: 7 },
          { name: 'lng', type: 'decimal', precision: 10, scale: 7 },
          { name: 'zip', type: 'varchar', isNullable: true },
          { name: 'city', type: 'varchar', isNullable: true },
          { name: 'state', type: 'varchar', isNullable: true },
          { name: 'country', type: 'varchar', isNullable: true },
          { name: 'formatted_address', type: 'varchar', isNullable: true },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('locations');
    await queryRunner.dropTable('attachment');
  }
}
