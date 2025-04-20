import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateAttachments1712944800004 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create attachments table
    await queryRunner.createTable(
      new Table({
        name: 'attachments',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'thumbnail',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'original',
            type: 'varchar',
            isNullable: true,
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

    // Add attachment references to various tables
    // For SeoSettings (ogImage)
    await queryRunner.query(`
      ALTER TABLE "seo_settings" 
      ADD COLUMN "og_image_id" integer
    `);

    await queryRunner.createForeignKey(
      'seo_settings',
      new TableForeignKey({
        name: 'FK_seo_settings_attachments',
        columnNames: ['og_image_id'],
        referencedTableName: 'attachments',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    // For Maintenance (image)
    await queryRunner.query(`
      ALTER TABLE "maintenance_settings" 
      ADD COLUMN "image_id" integer
    `);

    await queryRunner.createForeignKey(
      'maintenance_settings',
      new TableForeignKey({
        name: 'FK_maintenance_settings_attachments',
        columnNames: ['image_id'],
        referencedTableName: 'attachments',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    // For PromoPopup (image)
    await queryRunner.query(`
      ALTER TABLE "promo_popups" 
      ADD COLUMN "image_id" integer
    `);

    await queryRunner.createForeignKey(
      'promo_popups',
      new TableForeignKey({
        name: 'FK_promo_popups_attachments',
        columnNames: ['image_id'],
        referencedTableName: 'attachments',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys first
    await queryRunner.dropForeignKey(
      'promo_popups',
      'FK_promo_popups_attachments',
    );
    await queryRunner.dropForeignKey(
      'maintenance_settings',
      'FK_maintenance_settings_attachments',
    );
    await queryRunner.dropForeignKey(
      'seo_settings',
      'FK_seo_settings_attachments',
    );

    // Drop attachment columns
    await queryRunner.query(`
      ALTER TABLE "promo_popups" 
      DROP COLUMN "image_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "maintenance_settings" 
      DROP COLUMN "image_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "seo_settings" 
      DROP COLUMN "og_image_id"
    `);

    // Drop attachments table
    await queryRunner.dropTable('attachments', true);
  }
}
