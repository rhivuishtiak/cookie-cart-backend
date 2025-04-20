import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateDeliveryAndPaymentTables1712944800002
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create delivery_times table
    await queryRunner.createTable(
      new Table({
        name: 'delivery_times',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'title',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'description',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'setting_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    // Create payment_gateways table
    await queryRunner.createTable(
      new Table({
        name: 'payment_gateways',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'title',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'setting_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    // Create indexes
    await queryRunner.createIndex(
      'delivery_times',
      new TableIndex({
        name: 'IDX_DELIVERY_TIMES_TITLE',
        columnNames: ['title'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'payment_gateways',
      new TableIndex({
        name: 'IDX_PAYMENT_GATEWAYS_NAME',
        columnNames: ['name'],
        isUnique: false,
      }),
    );

    // Create foreign keys
    await queryRunner.createForeignKey(
      'delivery_times',
      new TableForeignKey({
        name: 'FK_DELIVERY_TIMES_SETTING',
        columnNames: ['setting_id'],
        referencedTableName: 'settings',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'payment_gateways',
      new TableForeignKey({
        name: 'FK_PAYMENT_GATEWAYS_SETTING',
        columnNames: ['setting_id'],
        referencedTableName: 'settings',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys
    await queryRunner.dropForeignKey(
      'payment_gateways',
      'FK_PAYMENT_GATEWAYS_SETTING',
    );
    await queryRunner.dropForeignKey(
      'delivery_times',
      'FK_DELIVERY_TIMES_SETTING',
    );

    // Drop indexes
    await queryRunner.dropIndex(
      'payment_gateways',
      'IDX_PAYMENT_GATEWAYS_NAME',
    );
    await queryRunner.dropIndex('delivery_times', 'IDX_DELIVERY_TIMES_TITLE');

    // Drop tables in reverse order
    await queryRunner.dropTable('payment_gateways', true);
    await queryRunner.dropTable('delivery_times', true);
  }
}
