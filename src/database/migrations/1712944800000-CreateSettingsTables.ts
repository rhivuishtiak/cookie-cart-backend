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
            name: 'is_enable',
            type: 'boolean',
            default: false,
          },
          {
            name: 'tag_manager_id',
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
            name: 'is_enable',
            type: 'boolean',
            default: false,
          },
          {
            name: 'app_id',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'page_id',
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
            name: 'currency_to_wallet_ratio',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: false,
          },
          {
            name: 'default_ai',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'default_payment_gateway',
            type: 'varchar',
            length: '50',
            isNullable: false,
          },
          {
            name: 'free_shipping',
            type: 'boolean',
            default: false,
          },
          {
            name: 'free_shipping_amount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: true,
          },
          {
            name: 'guest_checkout',
            type: 'boolean',
            default: false,
          },
          {
            name: 'is_product_review',
            type: 'boolean',
            default: false,
          },
          {
            name: 'maximum_question_limit',
            type: 'int',
            default: 0,
          },
          {
            name: 'max_shop_distance',
            type: 'int',
            default: 0,
            isNullable: true,
          },
          {
            name: 'minimum_order_amount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            default: 0,
          },
          {
            name: 'shipping_class',
            type: 'int',
            default: 0,
          },
          {
            name: 'signup_points',
            type: 'int',
            default: 0,
          },
          {
            name: 'site_subtitle',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'site_title',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'stripe_card_only',
            type: 'boolean',
            default: false,
          },
          {
            name: 'tax_class',
            type: 'int',
            default: 0,
          },
          {
            name: 'use_ai',
            type: 'boolean',
            default: false,
          },
          {
            name: 'use_cash_on_delivery',
            type: 'boolean',
            default: false,
          },
          {
            name: 'use_enable_gateway',
            type: 'boolean',
            default: false,
          },
          {
            name: 'use_google_map',
            type: 'boolean',
            default: false,
          },
          {
            name: 'use_must_verify_email',
            type: 'boolean',
            default: false,
          },
          {
            name: 'use_otp',
            type: 'boolean',
            default: false,
          },
          {
            name: 'is_under_maintenance',
            type: 'boolean',
            default: false,
          },
          {
            name: 'is_promo_pop_up',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'is_multi_commission_rate',
            type: 'boolean',
            default: false,
          },
          {
            name: 'enable_terms',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'enable_coupons',
            type: 'boolean',
            default: false,
            isNullable: true,
          },
          {
            name: 'enable_email_for_digital_product',
            type: 'boolean',
            default: false,
          },
          {
            name: 'review_system',
            type: 'varchar',
            length: '50',
            isNullable: true,
          },
          {
            name: 'google_settings_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'facebook_settings_id',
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
