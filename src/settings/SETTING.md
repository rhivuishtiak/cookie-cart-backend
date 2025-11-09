# Settings Module: Database Structure

## Overview

This document outlines the database tables and relationships managed by the Settings module in this application. The core of the settings is handled by the `settings` and `settings_options` tables, which connect to numerous other tables to configure various application aspects.

## Tables Managed by Settings Module

1.  **`settings`**: The root table for localized settings.
2.  **`settings_options`**: Central table holding most configuration options and links to other setting details.
3.  **`payment_gateways`**: Stores available payment gateway options.
4.  **`currency_options`**: Defines currency formatting rules.
5.  **`seo_settings`**: Contains SEO metadata (title, description, OG tags, etc.).
6.  **`server_info`**: Stores server configuration details (memory limit, execution time, etc.).
7.  **`push_notifications`**: Configuration for push notification events.
8.  **`sms_events`**: Configuration for SMS notification events.
9.  **`app_settings`**: Stores mobile app-specific settings.
10. **`maintenance_settings`**: Configuration for site maintenance mode.
11. **`promo_popups`**: Stores settings for promotional popups.
12. **`email_admins`**: Defines which email events trigger admin notifications.
13. **`email_vendors`**: Defines which email events trigger vendor notifications.
14. **`email_customers`**: Defines which email events trigger customer notifications.
15. **`email_events`**: Links the specific admin, vendor, and customer email settings together.
16. **`google_settings`**: Stores Google service configurations (Tag Manager).
17. **`facebook_settings`**: Stores Facebook service configurations (App ID, Page ID).
18. **`contact_details`**: Contains contact information (phone, email, website).
19. **`shop_socials`**: Stores links to social media profiles associated with contact details.
20. **`delivery_time`**: Defines available delivery time slots.
21. **`settings_options_payment_gateways`** (Join Table): Manages the Many-to-Many relationship between `settings_options` and `payment_gateways`.

**Note:** The settings module also relates to common entities like `attachments` (for logos, images) and `locations` (for contact details), which are defined elsewhere but crucial for the settings functionality.

## Relationships

**Core Relationship:**

*   **`settings` (1) <-> `settings_options` (1):** Each `settings` record (representing a specific language context) has exactly one corresponding `settings_options` record holding the bulk of the configuration.
    *   Defined by: `Setting.options` (`@OneToOne`) and its implicit inverse.

**Relationships Centered Around `settings_options`:**

*   **`settings_options` (1) -> `seo_settings` (1):** One-to-One.
*   **`settings_options` (1) -> `currency_options` (1):** One-to-One.
*   **`settings_options` (1) -> `contact_details` (1):** One-to-One.
*   **`settings_options` (1) -> `server_info` (1):** One-to-One.
*   **`settings_options` (1) -> `push_notification` (1):** One-to-One.
*   **`settings_options` (1) -> `sms_event` (1):** One-to-One.
*   **`settings_options` (1) -> `email_event` (1):** One-to-One.
*   **`settings_options` (1) -> `google_settings` (0..1):** One-to-One, *Nullable*.
*   **`settings_options` (1) -> `facebook_settings` (0..1):** One-to-One, *Nullable*.
*   **`settings_options` (1) -> `maintenance_settings` (1):** One-to-One.
*   **`settings_options` (1) -> `promo_popup` (1):** One-to-One.
*   **`settings_options` (1) -> `app_settings` (1):** One-to-One.
*   **`settings_options` (1) -> `attachment` (*):** Multiple Many-to-One relationships for `logo` and `collapseLogo`.
*   **`settings_options` (1) <-> `delivery_time` (*):** One-to-Many.
*   **`settings_options` (*) <-> `payment_gateway` (*):** Many-to-Many (via `settings_options_payment_gateways` join table).

**Other Notable Relationships:**

*   **`contact_details` (1) -> `location` (1):** One-to-One.
*   **`contact_details` (1) <-> `shop_socials` (*):** One-to-Many.
*   **`email_event` (1) -> `email_admin` (1):** One-to-One.
*   **`email_event` (1) -> `email_vendor` (1):** One-to-One.
*   **`email_event` (1) -> `email_customer` (1):** One-to-One.
*   **`seo_settings` (1) -> `attachment` (0..1):** Many-to-One (for `ogImage`).
*   **`maintenance_settings` (1) -> `attachment` (0..1):** Many-to-One (for `image`).
*   **`promo_popup` (1) -> `attachment` (1):** Many-to-One (for `image`).

## Key Fields & Notes

*   All entities extend `CoreEntity`, providing `id` (serial primary key), `created_at`, and `updated_at` fields.
*   Relationships involving `google_settings` and `facebook_settings` from `settings_options` are nullable, meaning they are not required.
*   The `promo_popups` table has a `jsonb` column (`pop_up_not_show`) to store structured JSON data.
*   Most relationships utilize `{ cascade: true }` for easier data management and `{ eager: true }` for automatic loading (be mindful of performance implications with many eager relations).
*   Numeric fields like currency amounts or coordinates use appropriate `decimal` or `numeric` types with defined precision/scale.

## Data Type Optimizations
- Currency fields use decimal with precision 10, scale 2
- Coordinates use decimal with precision 10/11, scale 8
- Proper indexing on frequently queried fields

## Cascade Operations
All relationships are configured with appropriate cascade options:
- Most one-to-one relationships use `{ cascade: true }`
- One-to-many relationships use `{ cascade: true }` for proper data management
- Many-to-one relationships maintain referential integrity

## Notes
- The `promoPopup`, `googleSettings`, and `facebookSettings` relationships are nullable
- All entities extend `CoreEntity` which provides common fields like `id`, `created_at`, and `updated_at`
- Proper indexing is maintained through TypeORM's relationship configurations 