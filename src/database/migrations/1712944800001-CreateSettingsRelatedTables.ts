import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateSettingsRelatedTables1712944800001
  implements MigrationInterface
{
  name = 'CreateSettingsRelatedTables1712944800001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create locations table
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
          {
            name: 'lat',
            type: 'decimal',
            precision: 10,
            scale: 8,
            isNullable: false,
          },
          {
            name: 'lng',
            type: 'decimal',
            precision: 11,
            scale: 8,
            isNullable: false,
          },
          {
            name: 'city',
            type: 'varchar',
            length: '100',
            isNullable: true,
          },
          {
            name: 'state',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'country',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'zip',
            type: 'varchar',
            length: '20',
            isNullable: true,
          },
          {
            name: 'formattedAddress',
            type: 'varchar',
            length: '255',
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

    // Create contact_details table
    await queryRunner.createTable(
      new Table({
        name: 'contact_details',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'contact',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'website',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'location_id',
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

    // Create shop_socials table
    await queryRunner.createTable(
      new Table({
        name: 'shop_socials',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'icon',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'url',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'contact_details_id',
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

    // Create seo_settings table
    await queryRunner.createTable(
      new Table({
        name: 'seo_settings',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'metaTitle',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'metaDescription',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'ogTitle',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'ogDescription',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'twitterHandle',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'twitterCardType',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'metaTags',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'canonicalUrl',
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

    // Create server_infos table
    await queryRunner.createTable(
      new Table({
        name: 'server_infos',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'memory_limit',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'post_max_size',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'max_input_time',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'max_execution_time',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'upload_max_filesize',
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

    // Create currency_options table
    await queryRunner.createTable(
      new Table({
        name: 'currency_options',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'formation',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'fractions',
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

    // Create maintenance_settings table
    await queryRunner.createTable(
      new Table({
        name: 'maintenance_settings',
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
            isNullable: false,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: false,
          },
          {
            name: 'start',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'until',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'isUnderMaintenance',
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

    // Create logo_settings table
    await queryRunner.createTable(
      new Table({
        name: 'logo_settings',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'original',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'thumbnail',
            type: 'varchar',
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

    // Create popup_not_shows table
    await queryRunner.createTable(
      new Table({
        name: 'popup_not_shows',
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
            isNullable: false,
          },
          {
            name: 'popUpExpiredIn',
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

    // Create promo_popups table
    await queryRunner.createTable(
      new Table({
        name: 'promo_popups',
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
            isNullable: false,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: false,
          },
          {
            name: 'popUpDelay',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'popUpExpiredIn',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'isPopUpNotShow',
            type: 'boolean',
            default: false,
          },
          {
            name: 'popUpNotShowId',
            type: 'int',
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

    // Add foreign keys to settings table
    await queryRunner.query(`
      ALTER TABLE "settings" 
      ADD COLUMN "contactDetailsId" integer,
      ADD COLUMN "seoSettingsId" integer,
      ADD COLUMN "serverInfoId" integer,
      ADD COLUMN "currencyOptionsId" integer,
      ADD COLUMN "maintenanceSettingsId" integer,
      ADD COLUMN "logoSettingsId" integer,
      ADD COLUMN "promoPopupId" integer,
      ADD COLUMN "googleSettingsId" integer,
      ADD COLUMN "facebookSettingsId" integer
    `);

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_contact_details',
        columnNames: ['contactDetailsId'],
        referencedTableName: 'contact_details',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_seo_settings',
        columnNames: ['seoSettingsId'],
        referencedTableName: 'seo_settings',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_server_infos',
        columnNames: ['serverInfoId'],
        referencedTableName: 'server_infos',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_currency_options',
        columnNames: ['currencyOptionsId'],
        referencedTableName: 'currency_options',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_maintenance_settings',
        columnNames: ['maintenanceSettingsId'],
        referencedTableName: 'maintenance_settings',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_logo_settings',
        columnNames: ['logoSettingsId'],
        referencedTableName: 'logo_settings',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_promo_popups',
        columnNames: ['promoPopupId'],
        referencedTableName: 'promo_popups',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_google_settings',
        columnNames: ['googleSettingsId'],
        referencedTableName: 'google_settings',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        name: 'FK_settings_facebook_settings',
        columnNames: ['facebookSettingsId'],
        referencedTableName: 'facebook_settings',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    // Add foreign key to promo_popups table
    await queryRunner.createForeignKey(
      'promo_popups',
      new TableForeignKey({
        name: 'FK_promo_popups_popup_not_shows',
        columnNames: ['popUpNotShowId'],
        referencedTableName: 'popup_not_shows',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    // Create indexes
    await queryRunner.createIndex(
      'locations',
      new TableIndex({
        name: 'IDX_LOCATIONS_LAT_LNG',
        columnNames: ['lat', 'lng'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'shop_socials',
      new TableIndex({
        name: 'IDX_SHOP_SOCIALS_ICON',
        columnNames: ['icon'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'contact_details',
      new TableIndex({
        name: 'IDX_CONTACT_DETAILS_CONTACT_WEBSITE',
        columnNames: ['contact', 'website'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'seo_settings',
      new TableIndex({
        name: 'IDX_SEO_SETTINGS_META_TITLE',
        columnNames: ['metaTitle'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'server_infos',
      new TableIndex({
        name: 'IDX_SERVER_INFOS_MEMORY_LIMIT',
        columnNames: ['memory_limit'],
        isUnique: false,
      }),
    );

    await queryRunner.createIndex(
      'currency_options',
      new TableIndex({
        name: 'IDX_CURRENCY_OPTIONS_FORMATION',
        columnNames: ['formation'],
        isUnique: false,
      }),
    );

    // Create foreign keys
    await queryRunner.createForeignKey(
      'shop_socials',
      new TableForeignKey({
        name: 'FK_SHOP_SOCIALS_CONTACT_DETAILS',
        columnNames: ['contact_details_id'],
        referencedTableName: 'contact_details',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'contact_details',
      new TableForeignKey({
        name: 'FK_CONTACT_DETAILS_LOCATION',
        columnNames: ['location_id'],
        referencedTableName: 'locations',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys
    await queryRunner.dropForeignKey(
      'contact_details',
      'FK_CONTACT_DETAILS_LOCATION',
    );
    await queryRunner.dropForeignKey(
      'shop_socials',
      'FK_SHOP_SOCIALS_CONTACT_DETAILS',
    );

    // Drop indexes
    await queryRunner.dropIndex(
      'currency_options',
      'IDX_CURRENCY_OPTIONS_FORMATION',
    );
    await queryRunner.dropIndex(
      'server_infos',
      'IDX_SERVER_INFOS_MEMORY_LIMIT',
    );
    await queryRunner.dropIndex('seo_settings', 'IDX_SEO_SETTINGS_META_TITLE');
    await queryRunner.dropIndex(
      'contact_details',
      'IDX_CONTACT_DETAILS_CONTACT_WEBSITE',
    );
    await queryRunner.dropIndex('shop_socials', 'IDX_SHOP_SOCIALS_ICON');
    await queryRunner.dropIndex('locations', 'IDX_LOCATIONS_LAT_LNG');

    // Drop foreign keys from promo_popups table
    await queryRunner.dropForeignKey(
      'promo_popups',
      'FK_promo_popups_popup_not_shows',
    );

    // Drop foreign keys from settings table
    await queryRunner.dropForeignKey(
      'settings',
      'FK_settings_facebook_settings',
    );
    await queryRunner.dropForeignKey('settings', 'FK_settings_google_settings');
    await queryRunner.dropForeignKey('settings', 'FK_settings_promo_popups');
    await queryRunner.dropForeignKey('settings', 'FK_settings_logo_settings');
    await queryRunner.dropForeignKey(
      'settings',
      'FK_settings_maintenance_settings',
    );
    await queryRunner.dropForeignKey(
      'settings',
      'FK_settings_currency_options',
    );
    await queryRunner.dropForeignKey('settings', 'FK_settings_server_infos');
    await queryRunner.dropForeignKey('settings', 'FK_settings_seo_settings');
    await queryRunner.dropForeignKey('settings', 'FK_settings_contact_details');

    // Drop columns from settings table
    await queryRunner.query(`
      ALTER TABLE "settings" 
      DROP COLUMN "facebookSettingsId",
      DROP COLUMN "googleSettingsId",
      DROP COLUMN "promoPopupId",
      DROP COLUMN "logoSettingsId",
      DROP COLUMN "maintenanceSettingsId",
      DROP COLUMN "currencyOptionsId",
      DROP COLUMN "serverInfoId",
      DROP COLUMN "seoSettingsId",
      DROP COLUMN "contactDetailsId"
    `);

    // Drop tables in reverse order
    await queryRunner.dropTable('promo_popups', true);
    await queryRunner.dropTable('popup_not_shows', true);
    await queryRunner.dropTable('logo_settings', true);
    await queryRunner.dropTable('maintenance_settings', true);
    await queryRunner.dropTable('currency_options', true);
    await queryRunner.dropTable('server_infos', true);
    await queryRunner.dropTable('seo_settings', true);
    await queryRunner.dropTable('contact_details', true);
    await queryRunner.dropTable('shop_socials', true);
    await queryRunner.dropTable('locations', true);
  }
}
