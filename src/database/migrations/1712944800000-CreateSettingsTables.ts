import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateSettingsTables1712944800000 implements MigrationInterface {
  name = 'CreateSettingsTables1712944800000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create google_settings table
    await queryRunner.createTable(
      new Table({
        name: 'google_settings',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'isEnable',
            type: 'boolean',
            default: false,
          },
          {
            name: 'tagManagerId',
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

    // Create facebook_settings table
    await queryRunner.createTable(
      new Table({
        name: 'facebook_settings',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'isEnable',
            type: 'boolean',
            default: false,
          },
          {
            name: 'appId',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'pageId',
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

    // Create settings table
    await queryRunner.createTable(
      new Table({
        name: 'settings',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'language',
            type: 'varchar',
            length: '10',
            isNullable: false,
          },
          {
            name: 'translated_languages',
            type: 'text',
            isArray: true,
            default: "'{}'",
          },
          {
            name: 'currency',
            type: 'varchar',
            length: '10',
            isNullable: false,
          },
          {
            name: 'currencyToWalletRatio',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: false,
          },
          {
            name: 'defaultAi',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'defaultPaymentGateway',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'freeShipping',
            type: 'boolean',
            default: false,
          },
          {
            name: 'freeShippingAmount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: true,
          },
          {
            name: 'guestCheckout',
            type: 'boolean',
            default: false,
          },
          {
            name: 'isProductReview',
            type: 'boolean',
            default: false,
          },
          {
            name: 'maximumQuestionLimit',
            type: 'int',
            default: 0,
          },
          {
            name: 'maxShopDistance',
            type: 'int',
            default: 0,
          },
          {
            name: 'minimumOrderAmount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            default: 0,
          },
          {
            name: 'shippingClass',
            type: 'int',
            default: 0,
          },
          {
            name: 'signupPoints',
            type: 'int',
            default: 0,
          },
          {
            name: 'siteSubtitle',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'siteTitle',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'StripeCardOnly',
            type: 'boolean',
            default: false,
          },
          {
            name: 'taxClass',
            type: 'int',
            default: 0,
          },
          {
            name: 'useAi',
            type: 'boolean',
            default: false,
          },
          {
            name: 'useCashOnDelivery',
            type: 'boolean',
            default: false,
          },
          {
            name: 'useEnableGateway',
            type: 'boolean',
            default: false,
          },
          {
            name: 'useGoogleMap',
            type: 'boolean',
            default: false,
          },
          {
            name: 'useMustVerifyEmail',
            type: 'boolean',
            default: false,
          },
          {
            name: 'useOtp',
            type: 'boolean',
            default: false,
          },
          {
            name: 'isUnderMaintenance',
            type: 'boolean',
            default: false,
          },
          {
            name: 'isPromoPopUp',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'isMultiCommissionRate',
            type: 'boolean',
            default: false,
          },
          {
            name: 'enableTerms',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'enableCoupons',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'enableEmailForDigitalProduct',
            type: 'boolean',
            default: false,
          },
          {
            name: 'reviewSystem',
            type: 'varchar',
            length: '50',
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

    // Create indexes
    await queryRunner.createIndex(
      'settings',
      new TableIndex({
        name: 'IDX_SETTINGS_LANGUAGE_CURRENCY',
        columnNames: ['language', 'currency'],
        isUnique: false,
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes
    await queryRunner.dropIndex('settings', 'IDX_SETTINGS_LANGUAGE_CURRENCY');

    // Drop tables in reverse order
    await queryRunner.dropTable('settings', true);
    await queryRunner.dropTable('facebook_settings', true);
    await queryRunner.dropTable('google_settings', true);
  }
}
