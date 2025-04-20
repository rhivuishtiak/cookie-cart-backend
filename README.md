# Cookie Cart Backend

## Development Setup

### Prerequisites
- Node.js 16+
- PostgreSQL 14+
- Docker and Docker Compose (optional)

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update environment variables in `.env`

4. Start the application:
```bash
npm run start:dev
```

### Docker Development

1. Build and start containers:
```bash
npm run docker:dev
```

This will:
- Start PostgreSQL container
- Run database migrations
- Seed initial data
- Start the application in development mode

### Database Management

#### Migrations

Run migrations for different environments:

```bash
# Development
npm run migration:dev

# Staging
npm run migration:stg

# Production
npm run migration:prod
```

Revert migrations:

```bash
# Development
npm run migration:dev:revert

# Staging
npm run migration:stg:revert

# Production
npm run migration:prod:revert
```

#### Seeding

Seed data for different environments:

```bash
# Development
npm run seed:dev

# Staging
npm run seed:stg

# Production
npm run seed:prod
```

### Environment Files

- `.env.dev` - Development environment
- `.env.stg` - Staging environment
- `.env.prod` - Production environment

Make sure to update these files with appropriate values for each environment.

## API Documentation

The API documentation is available at `http://localhost:5000/api/docs` when running in development mode.

## Development Commands

### Local Development
```bash
# Install dependencies
yarn install
# or
npm install

# Start development server
yarn start:dev
# or
npm run start:dev
```

### Docker Development
```bash
# Start development environment
yarn docker:dev
# or
npm run docker:dev

# Stop containers
yarn docker:down
# or
npm run docker:down

# Rebuild containers
yarn docker:rebuild
# or
npm run docker:rebuild
```

### Database Migrations

#### Development Environment
```bash
# Run migrations
yarn migration:dev
# or
npm run migration:dev

# Revert migrations
yarn migration:dev:revert
# or
npm run migration:dev:revert
```

#### Staging Environment
```bash
# Run migrations
yarn migration:stg
# or
npm run migration:stg

# Revert migrations
yarn migration:stg:revert
# or
npm run migration:stg:revert
```

#### Production Environment
```bash
# Run migrations
yarn migration:prod
# or
npm run migration:prod

# Revert migrations
yarn migration:prod:revert
# or
npm run migration:prod:revert
```

#### Running Migrations in Docker
```bash
# After starting containers
docker exec -it cookie-cart-api-dev yarn migration:dev
# or
docker exec -it cookie-cart-api-dev npm run migration:dev
```

### Testing
```bash
# Run tests
yarn test
# or
npm run test

# Run tests with coverage
yarn test:cov
# or
npm run test:cov
```

### Production
```bash
# Build for production
yarn build
# or
npm run build

# Start production server
yarn start:prod
# or
npm run start:prod
```

## Health Checks

# Test health endpoint
curl http://localhost:5000/api/health

# Test analytics endpoint
curl http://localhost:5000/api/analytics

# Test with authentication (example)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/users/me

## Troubleshooting

### Database Connection Issues
```bash
# Check if database is accessible
docker exec -it cookie-cart-db-dev psql -U postgres -d cookie_cart

# Check container logs
docker logs cookie-cart-api-dev
docker logs cookie-cart-db-dev
```

### Important Notes
- Always backup your database before running migrations in production
- Ensure your `.env` files have the correct database connection details
- The postgres container has a healthcheck, but you should verify the database is fully ready before running migrations
- For production deployments, always run migrations before starting containers
- For development, you can run migrations either before or after starting containers


Database Commands: 

```bash
docker exec -it cookie-cart-db-dev psql -U CookieCart -l
docker exec -it cookie-cart-db-dev psql -U CookieCart -d cookie_cart_dev
```