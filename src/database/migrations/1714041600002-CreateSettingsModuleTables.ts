import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateSettingsModuleTables1714041600002
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1) payment_gateways
    await queryRunner.createTable(
      new Table({
        name: 'payment_gateways',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'name', type: 'varchar', length: '100', isUnique: true },
          { name: 'title', type: 'varchar', length: '100' },
        ],
      }),
      true,
    );

    // 2) currency_options
    await queryRunner.createTable(
      new Table({
        name: 'currency_options',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'formation', type: 'varchar' },
          { name: 'fractions', type: 'int' },
        ],
      }),
      true,
    );

    // 3) seo_settings
    await queryRunner.createTable(
      new Table({
        name: 'seo_settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'meta_title', type: 'varchar', isNullable: true },
          { name: 'meta_description', type: 'varchar', isNullable: true },
          { name: 'og_title', type: 'varchar', isNullable: true },
          { name: 'og_description', type: 'varchar', isNullable: true },
          { name: 'twitter_handle', type: 'varchar', isNullable: true },
          { name: 'twitter_card_type', type: 'varchar', isNullable: true },
          { name: 'meta_tags', type: 'jsonb', isNullable: true },
          { name: 'canonical_url', type: 'varchar', isNullable: true },
          { name: 'og_image_id', type: 'int', isNullable: true },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'seo_settings',
      new TableForeignKey({
        columnNames: ['og_image_id'],
        referencedTableName: 'attachment',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
      }),
    );

    // 4) server_info
    await queryRunner.createTable(
      new Table({
        name: 'server_info',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'upload_max_filesize', type: 'int' },
          { name: 'memory_limit', type: 'varchar' },
          { name: 'max_execution_time', type: 'int' },
          { name: 'max_input_time', type: 'int' },
          { name: 'post_max_size', type: 'int' },
        ],
      }),
      true,
    );

    // 5) push_notifications
    await queryRunner.createTable(
      new Table({
        name: 'push_notifications',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'order', type: 'boolean', default: false },
          { name: 'message', type: 'boolean', default: false },
          { name: 'store_notice', type: 'boolean', default: false },
        ],
      }),
      true,
    );

    // 6) sms_events
    await queryRunner.createTable(
      new Table({
        name: 'sms_events',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'status_change_order', type: 'boolean', default: false },
          { name: 'refund_order', type: 'boolean', default: false },
          { name: 'payment_order', type: 'boolean', default: false },
        ],
      }),
      true,
    );

    // 7) app_settings
    await queryRunner.createTable(
      new Table({
        name: 'app_settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'last_checking_time', type: 'timestamp' },
          { name: 'trust', type: 'boolean', default: false },
        ],
      }),
      true,
    );

    // 8) maintenance_settings
    await queryRunner.createTable(
      new Table({
        name: 'maintenance_settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'title', type: 'varchar' },
          { name: 'description', type: 'text' },
          { name: 'start', type: 'varchar' },
          { name: 'until', type: 'varchar' },
          { name: 'is_under_maintenance', type: 'boolean', default: false },
          { name: 'image_id', type: 'int', isNullable: true },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'maintenance_settings',
      new TableForeignKey({
        columnNames: ['image_id'],
        referencedTableName: 'attachment',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // 9) promo_popups
    await queryRunner.createTable(
      new Table({
        name: 'promo_popups',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'title', type: 'varchar' },
          { name: 'description', type: 'text' },
          { name: 'pop_up_delay', type: 'int' },
          { name: 'pop_up_expired_in', type: 'int' },
          { name: 'is_pop_up_not_show', type: 'boolean', default: false },
          { name: 'pop_up_not_show', type: 'jsonb', isNullable: true },
          { name: 'image_id', type: 'int' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'promo_popups',
      new TableForeignKey({
        columnNames: ['image_id'],
        referencedTableName: 'attachment',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // 10) email_admins, email_vendors, email_customers
    await queryRunner.createTable(
      new Table({
        name: 'email_admins',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'status_change_order', type: 'boolean', default: false },
          { name: 'refund_order', type: 'boolean', default: false },
          { name: 'payment_order', type: 'boolean', default: false },
        ],
      }),
      true,
    );
    await queryRunner.createTable(
      new Table({
        name: 'email_vendors',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'create_question', type: 'boolean', default: false },
          { name: 'status_change_order', type: 'boolean', default: false },
          { name: 'refund_order', type: 'boolean', default: false },
          { name: 'payment_order', type: 'boolean', default: false },
          { name: 'create_review', type: 'boolean', default: false },
        ],
      }),
      true,
    );
    await queryRunner.createTable(
      new Table({
        name: 'email_customers',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'status_change_order', type: 'boolean', default: false },
          { name: 'refund_order', type: 'boolean', default: false },
          { name: 'payment_order', type: 'boolean', default: false },
          { name: 'answer_question', type: 'boolean', default: false },
        ],
      }),
      true,
    );

    // 11) email_events
    await queryRunner.createTable(
      new Table({
        name: 'email_events',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'admin_id', type: 'int' },
          { name: 'vendor_id', type: 'int' },
          { name: 'customer_id', type: 'int' },
        ],
      }),
      true,
    );
    await Promise.all([
      queryRunner.createForeignKey(
        'email_events',
        new TableForeignKey({
          columnNames: ['admin_id'],
          referencedTableName: 'email_admins',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'email_events',
        new TableForeignKey({
          columnNames: ['vendor_id'],
          referencedTableName: 'email_vendors',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'email_events',
        new TableForeignKey({
          columnNames: ['customer_id'],
          referencedTableName: 'email_customers',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
    ]);

    // 12) google_settings, facebook_settings
    await queryRunner.createTable(
      new Table({
        name: 'google_settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'is_enable', type: 'boolean', default: false },
          { name: 'tag_manager_id', type: 'varchar', isNullable: true },
        ],
      }),
      true,
    );
    await queryRunner.createTable(
      new Table({
        name: 'facebook_settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'is_enable', type: 'boolean', default: false },
          { name: 'app_id', type: 'varchar', isNullable: true },
          { name: 'page_id', type: 'varchar', isNullable: true },
        ],
      }),
      true,
    );

    // 13) contact_details
    await queryRunner.createTable(
      new Table({
        name: 'contact_details',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'contact', type: 'varchar' },
          { name: 'email_address', type: 'varchar', isNullable: true },
          { name: 'website', type: 'varchar' },
          { name: 'location_id', type: 'int' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'contact_details',
      new TableForeignKey({
        columnNames: ['location_id'],
        referencedTableName: 'locations',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // 14) shop_socials
    await queryRunner.createTable(
      new Table({
        name: 'shop_socials',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'url', type: 'varchar' },
          { name: 'icon', type: 'varchar' },
          { name: 'contact_details_id', type: 'int' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'shop_socials',
      new TableForeignKey({
        columnNames: ['contact_details_id'],
        referencedTableName: 'contact_details',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // 15) settings_options
    await queryRunner.createTable(
      new Table({
        name: 'settings_options',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },

          // core attachment
          { name: 'seo_id', type: 'int' },
          { name: 'logo_id', type: 'int' },
          { name: 'collapse_logo_id', type: 'int' },

          // toggles & review
          { name: 'use_otp', type: 'boolean', default: false },
          { name: 'use_google_map', type: 'boolean', default: false },
          { name: 'enable_terms', type: 'boolean', default: false },
          { name: 'is_multi_commission_rate', type: 'boolean', default: false },
          { name: 'enable_coupons', type: 'boolean', default: false },
          { name: 'enable_review_popup', type: 'boolean', default: false },
          { name: 'review_system_value', type: 'varchar', isNullable: true },
          { name: 'review_system_name', type: 'varchar', isNullable: true },

          // currency
          { name: 'currency', type: 'varchar' },
          { name: 'currency_options_id', type: 'int' },
          { name: 'tax_class', type: 'numeric', default: 1 },

          // site info
          { name: 'site_title', type: 'varchar' },
          { name: 'signup_points', type: 'int', default: 0 },
          { name: 'site_subtitle', type: 'varchar' },
          { name: 'shipping_class', type: 'int', default: 0 },

          // contact details
          { name: 'contact_details_id', type: 'int' },

          // payment
          {
            name: 'default_payment_gateway',
            type: 'varchar',
            isNullable: true,
          },

          // checkout & shipping
          { name: 'use_enable_gateway', type: 'boolean', default: false },
          { name: 'use_cash_on_delivery', type: 'boolean', default: false },
          {
            name: 'minimum_order_amount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            default: '0',
          },
          { name: 'free_shipping', type: 'boolean', default: false },
          {
            name: 'free_shipping_amount',
            type: 'decimal',
            precision: 10,
            scale: 2,
            default: '0',
          },
          { name: 'use_must_verify_email', type: 'boolean', default: false },

          // product & checkout
          { name: 'guest_checkout', type: 'boolean', default: false },
          { name: 'is_product_review', type: 'boolean', default: false },

          // AI
          { name: 'default_ai', type: 'varchar', default: `'default'` },

          // limits
          {
            name: 'max_shop_distance',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: true,
          },
          { name: 'maximum_question_limit', type: 'int', default: 0 },
          { name: 'currency_to_wallet_ratio', type: 'int', default: 1 },
          { name: 'stripe_card_only', type: 'boolean', default: false },

          // relations to other modules
          { name: 'server_info_id', type: 'int' },
          { name: 'push_notification_id', type: 'int' },
          { name: 'sms_event_id', type: 'int' },
          { name: 'email_event_id', type: 'int' },
          { name: 'google_settings_id', type: 'int', isNullable: true },
          { name: 'facebook_settings_id', type: 'int', isNullable: true },
          { name: 'use_ai', type: 'boolean', default: false },
          { name: 'site_link', type: 'varchar', default: `'default'` },
          { name: 'copyright_text', type: 'varchar', default: `'default'` },
          { name: 'external_text', type: 'varchar', default: `'default'` },
          { name: 'external_link', type: 'varchar', default: `'default'` },
          { name: 'maintenance_settings_id', type: 'int' },
          { name: 'promo_popup_id', type: 'int' },
          { name: 'app_settings_id', type: 'int' },
        ],
      }),
      true,
    );

    // FKs for settings_options
    await Promise.all([
      // attachment & SEO
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['seo_id'],
          referencedTableName: 'seo_settings',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['logo_id'],
          referencedTableName: 'attachment',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['collapse_logo_id'],
          referencedTableName: 'attachment',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),

      // currency
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['currency_options_id'],
          referencedTableName: 'currency_options',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),

      // contact
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['contact_details_id'],
          referencedTableName: 'contact_details',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),

      // system modules
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['server_info_id'],
          referencedTableName: 'server_info',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['push_notification_id'],
          referencedTableName: 'push_notifications',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['sms_event_id'],
          referencedTableName: 'sms_events',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['email_event_id'],
          referencedTableName: 'email_events',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),

      // social & AI
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['google_settings_id'],
          referencedTableName: 'google_settings',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['facebook_settings_id'],
          referencedTableName: 'facebook_settings',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),

      // maintenance & promo & app
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['maintenance_settings_id'],
          referencedTableName: 'maintenance_settings',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['promo_popup_id'],
          referencedTableName: 'promo_popups',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options',
        new TableForeignKey({
          columnNames: ['app_settings_id'],
          referencedTableName: 'app_settings',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
    ]);

    // 16) join table settings_options_payment_gateways
    await queryRunner.createTable(
      new Table({
        name: 'settings_options_payment_gateways',
        columns: [
          {
            name: 'settings_options_id',
            type: 'int',
            isPrimary: true,
          },
          {
            name: 'payment_gateway_id',
            type: 'int',
            isPrimary: true,
          },
        ],
      }),
      true,
    );
    await Promise.all([
      queryRunner.createForeignKey(
        'settings_options_payment_gateways',
        new TableForeignKey({
          columnNames: ['settings_options_id'],
          referencedTableName: 'settings_options',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
      queryRunner.createForeignKey(
        'settings_options_payment_gateways',
        new TableForeignKey({
          columnNames: ['payment_gateway_id'],
          referencedTableName: 'payment_gateways',
          referencedColumnNames: ['id'],
          onDelete: 'CASCADE',
        }),
      ),
    ]);

    // 17) delivery_time
    await queryRunner.createTable(
      new Table({
        name: 'delivery_time',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'title', type: 'varchar' },
          { name: 'description', type: 'varchar' },
          { name: 'settings_options_id', type: 'int' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'delivery_time',
      new TableForeignKey({
        columnNames: ['settings_options_id'],
        referencedTableName: 'settings_options',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // 18) settings "root" table
    await queryRunner.createTable(
      new Table({
        name: 'settings',
        columns: [
          { name: 'id', type: 'serial', isPrimary: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
          { name: 'options_id', type: 'int' },
          { name: 'language', type: 'varchar', length: '10' },
          {
            name: 'translated_languages',
            type: 'varchar',
            isArray: true,
            default: `ARRAY[]::varchar[]`,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'settings',
      new TableForeignKey({
        columnNames: ['options_id'],
        referencedTableName: 'settings_options',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // reverse order
    await queryRunner.dropTable('delivery_time', true);
    await queryRunner.dropTable('settings', true);
    await queryRunner.dropTable('settings_options_payment_gateways', true);
    await queryRunner.dropTable('settings_options', true);
    await queryRunner.dropTable('shop_socials', true);
    await queryRunner.dropTable('contact_details', true);
    await queryRunner.dropTable('facebook_settings', true);
    await queryRunner.dropTable('google_settings', true);
    await queryRunner.dropTable('email_events', true);
    await queryRunner.dropTable('email_customers', true);
    await queryRunner.dropTable('email_vendors', true);
    await queryRunner.dropTable('email_admins', true);
    await queryRunner.dropTable('promo_popups', true);
    await queryRunner.dropTable('maintenance_settings', true);
    await queryRunner.dropTable('app_settings', true);
    await queryRunner.dropTable('sms_events', true);
    await queryRunner.dropTable('push_notifications', true);
    await queryRunner.dropTable('server_info', true);
    await queryRunner.dropTable('seo_settings', true);
    await queryRunner.dropTable('currency_options', true);
    await queryRunner.dropTable('payment_gateways', true);
  }
}
