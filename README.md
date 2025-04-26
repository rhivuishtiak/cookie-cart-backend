# Cookie Cart Backend

> Create `.env, .env.dev, .env.stg, .env.prod` files based on `.env.example` and fill in the required values.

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
```bash
# Run migrations
yarn migration:run
# or
npm run migration:run

# Revert the last migration
yarn migration:revert
# or
npm run migration:revert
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

# Test health endpoint
curl http://localhost:5000/api/health

# Test analytics endpoint
curl http://localhost:5000/api/analytics

# Test with authentication (example)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/users/me