import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateEmailAndSmsTables1712944800003
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create email_admins table
    await queryRunner.createTable(
      new Table({
        name: 'email_admins',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create email_vendors table
    await queryRunner.createTable(
      new Table({
        name: 'email_vendors',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'createReview',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'createQuestion',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create email_customers table
    await queryRunner.createTable(
      new Table({
        name: 'email_customers',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'answerQuestion',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create email_events table
    await queryRunner.createTable(
      new Table({
        name: 'email_events',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'admin_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'vendor_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'customer_id',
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

    // Create sms_admins table
    await queryRunner.createTable(
      new Table({
        name: 'sms_admins',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create sms_vendors table
    await queryRunner.createTable(
      new Table({
        name: 'sms_vendors',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create sms_customers table
    await queryRunner.createTable(
      new Table({
        name: 'sms_customers',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'refundOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'paymentOrder',
            type: 'boolean',
            default: false,
          },
          {
            name: 'statusChangeOrder',
            type: 'boolean',
            default: false,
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

    // Create sms_events table
    await queryRunner.createTable(
      new Table({
        name: 'sms_events',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'admin_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'vendor_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'customer_id',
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

    // Add email and sms event id columns to settings table
    await queryRunner.query(`
      ALTER TABLE "settings" 
      ADD COLUMN "emailEventId" integer,
      ADD COLUMN "smsEventId" integer
    `);

    // Create foreign keys for email_events
    await queryRunner.createForeignKey(
      'email_events',
      new TableForeignKey({
        name: 'FK_EMAIL_EVENTS_ADMIN',
        columnNames: ['admin_id'],
        referencedTableName: 'email_admins',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'email_events',
      new TableForeignKey({
        name: 'FK_EMAIL_EVENTS_VENDOR',
        columnNames: ['vendor_id'],
        referencedTableName: 'email_vendors',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'email_events',
      new TableForeignKey({
        name: 'FK_EMAIL_EVENTS_CUSTOMER',
        columnNames: ['customer_id'],
        referencedTableName: 'email_customers',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // Create foreign keys for sms_events
    await queryRunner.createForeignKey(
      'sms_events',
      new TableForeignKey({
        name: 'FK_SMS_EVENTS_ADMIN',
        columnNames: ['admin_id'],
        referencedTableName: 'sms_admins',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'sms_events',
      new TableForeignKey({
        name: 'FK_SMS_EVENTS_VENDOR',
        columnNames: ['vendor_id'],
        referencedTableName: 'sms_vendors',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'sms_events',
      new TableForeignKey({
        name: 'FK_SMS_EVENTS_CUSTOMER',
        columnNames: ['customer_id'],
        referencedTableName: 'sms_customers',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // Create foreign keys from settings to events
    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_email_events',
        columnNames: ['emailEventId'],
        referencedTableName: 'email_events',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_sms_events',
        columnNames: ['smsEventId'],
        referencedTableName: 'sms_events',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys from settings table
    await queryRunner.dropForeignKey('settings', 'FK_settings_sms_events');
    await queryRunner.dropForeignKey('settings', 'FK_settings_email_events');

    // Drop foreign keys for sms_events
    await queryRunner.dropForeignKey('sms_events', 'FK_SMS_EVENTS_CUSTOMER');
    await queryRunner.dropForeignKey('sms_events', 'FK_SMS_EVENTS_VENDOR');
    await queryRunner.dropForeignKey('sms_events', 'FK_SMS_EVENTS_ADMIN');

    // Drop foreign keys for email_events
    await queryRunner.dropForeignKey(
      'email_events',
      'FK_EMAIL_EVENTS_CUSTOMER',
    );
    await queryRunner.dropForeignKey('email_events', 'FK_EMAIL_EVENTS_VENDOR');
    await queryRunner.dropForeignKey('email_events', 'FK_EMAIL_EVENTS_ADMIN');

    // Drop columns from settings table
    await queryRunner.query(`
      ALTER TABLE "settings" 
      DROP COLUMN "smsEventId",
      DROP COLUMN "emailEventId"
    `);

    // Drop tables in reverse order
    await queryRunner.dropTable('sms_events', true);
    await queryRunner.dropTable('sms_customers', true);
    await queryRunner.dropTable('sms_vendors', true);
    await queryRunner.dropTable('sms_admins', true);
    await queryRunner.dropTable('email_events', true);
    await queryRunner.dropTable('email_customers', true);
    await queryRunner.dropTable('email_vendors', true);
    await queryRunner.dropTable('email_admins', true);
  }
}
