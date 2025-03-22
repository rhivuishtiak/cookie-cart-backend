# API Documentation

This document provides a comprehensive list of all API endpoints available in the e-commerce platform.

**Base URL**: `http://localhost:5000/api/`

## Table of Contents

- [Analytics Module](#analytics-module)
- [Products Module](#products-module)
- [Orders Module](#orders-module)
- [Reviews Module](#reviews-module)
- [Categories Module](#categories-module)
- [Types Module](#types-module)
- [Wishlists Module](#wishlists-module)
- [Auth Module](#auth-module)
- [Import Module](#import-module)
- [Reports Module](#reports-module)
- [Additional Modules](#additional-modules)

## Analytics Module

| Method | Endpoint                  | Description                              |
|--------|---------------------------|------------------------------------------|
| GET    | `/analytics`              | Get general analytics data               |
| GET    | `/category-wise-product`  | Get product statistics by category       |
| GET    | `/low-stock-products`     | Get products with low inventory          |
| GET    | `/top-rate-product`       | Get highly rated products                |

## Products Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/products`                | Get all products with pagination        |
| GET    | `/products/:id`            | Get a specific product by ID            |
| POST   | `/products`                | Create a new product                    |
| PUT    | `/products/:id`            | Update a product                        |
| DELETE | `/products/:id`            | Delete a product                        |
| GET    | `/popular-products`        | Get popular products                    |
| GET    | `/best-selling-products`   | Get best selling products               |
| GET    | `/products-stock`          | Get product stock information           |
| GET    | `/draft-products`          | Get products in draft state             |

## Orders Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/orders`                  | Get all orders with pagination          |
| GET    | `/orders/:id`              | Get a specific order by ID              |
| POST   | `/orders`                  | Create a new order                      |
| PUT    | `/orders/:id`              | Update an order                         |
| DELETE | `/orders/:id`              | Delete an order                         |
| GET    | `/order-status`            | Get order status options                |
| GET    | `/order-files`             | Get order files/attachments             |
| POST   | `/checkout/verify`         | Verify checkout data                    |

## Reviews Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/reviews`                 | Get all reviews with pagination         |
| GET    | `/reviews/:id`             | Get a specific review by ID             |
| POST   | `/reviews`                 | Create a new review                     |
| PUT    | `/reviews/:id`             | Update a review                         |
| DELETE | `/reviews/:id`             | Delete a review                         |

## Categories Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/categories`              | Get all categories                      |
| GET    | `/categories/:id`          | Get a specific category                 |
| POST   | `/categories`              | Create a new category                   |
| PUT    | `/categories/:id`          | Update a category                       |
| DELETE | `/categories/:id`          | Delete a category                       |

## Types Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/types`                   | Get all product types                   |
| GET    | `/types/:slug`             | Get a specific type by slug             |
| POST   | `/types`                   | Create a new type                       |
| PUT    | `/types/:id`               | Update a type                           |
| DELETE | `/types/:id`               | Delete a type                           |

## Wishlists Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/wishlists`               | Get all wishlists with pagination       |
| POST   | `/wishlists`               | Create a new wishlist                   |
| PUT    | `/wishlists/:id`           | Update a wishlist                       |
| DELETE | `/wishlists/:id`           | Delete a wishlist                       |
| POST   | `/wishlists/toggle`         | Toggle a product in wishlist            |
| GET    | `/wishlists/in_wishlist/:product_id` | Check if product is in wishlist |

## Auth Module

| Method | Endpoint                           | Description                      |
|--------|-----------------------------------|----------------------------------|
| POST   | `/auth/register`                  | Register a new user              |
| POST   | `/auth/login`                     | User login                       |
| POST   | `/auth/forget-password`           | Request password reset           |
| POST   | `/auth/verify-forget-password-token` | Verify password reset token  |
| POST   | `/auth/reset-password`            | Reset password                   |
| POST   | `/auth/change-password`           | Change password                  |
| POST   | `/auth/logout`                    | User logout                      |
| POST   | `/auth/social-login`              | Login with social media          |
| POST   | `/auth/otp-login`                 | Login with OTP                   |
| POST   | `/auth/verify-otp`                | Verify OTP code                  |
| POST   | `/auth/send-otp-code`             | Send OTP code                    |

## Import Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| POST   | `/import-attributes`       | Import product attributes               |
| POST   | `/import-products`         | Import products                         |
| POST   | `/import-variation-options`| Import product variations               |

## Reports Module

| Method | Endpoint                   | Description                             |
|--------|----------------------------|-----------------------------------------|
| GET    | `/my-reports`              | Get user reports                        |

## Additional Modules

The following modules are included in the application but specific endpoints weren't visible in the provided code snippets:

- Users Module
- Attributes Module
- Shippings Module
- Taxes Module
- Tags Module
- Shops Module
- Withdraws Module
- Uploads Module
- Settings Module
- Coupons Module
- Addresses Module
- Refunds Module
- Authors Module
- Manufacturers Module
- Newsletters Module
- Question Module
- Feedback Module
- Payment Method Module
- Payment Intent Module
- WebHook Module
- Payment Module
- Store Notices Module
- Conversations Module
- Messages Module
- AI Module
- FAQs Module
- Notify Logs Module
- Terms And Conditions Module
- Flash Sale Module
- Refund Policies Module
- Refund Reason Module
- Become Seller Module
- Ownership Transfer Module

## Query Parameters

Many of the GET endpoints support the following query parameters:

- `limit`: Number of items per page (default varies by endpoint)
- `page`: Page number for pagination (default is 1)
- `search`: Search term to filter results
- Various filter parameters specific to each endpoint

## Authentication

Most endpoints require authentication via a JWT token. Include the token in the Authorization header: 

Authorization: Bearer {your_token}

## Error Responses

The API returns standard HTTP status codes:

- `200 OK`: Request succeeded
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication required or failed
- `403 Forbidden`: Permission denied
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Additional Endpoints

### Wishlists Module (Additional Endpoints)

| Method | Endpoint                           | Description                      |
|--------|-----------------------------------|----------------------------------|
| POST   | `/wishlists/toggle`               | Toggle product in wishlist       |
| GET    | `/wishlists/in_wishlist/:product_id` | Check if product is in wishlist |

### Products Module (Specific Query Parameters)

The Products endpoints support these additional query parameters:

- `text`: Text search in product name
- `type_slug`: Filter by product type
- `category_slug`: Filter by category
- `shop_id`: Filter by shop
- `author_slug`: Filter by author
- `manufacturer_slug`: Filter by manufacturer
- `status`: Filter by product status
- `visibility`: Filter by visibility

### Reviews Module (Specific Query Parameters)

The Reviews endpoints support these additional query parameters:

- `product_id`: Filter reviews by product ID 