import 'tsconfig-paths/register';
import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { config } from 'dotenv';

config();

const configService = new ConfigService();

export default new DataSource({
  type: 'postgres',
  host: configService.get('DB_HOST'), // Always use localhost for migrations since they run locally
  port: configService.get('DB_PORT'),
  username: configService.get('DB_USERNAME'),
  password: configService.get('DB_PASSWORD'),
  database: configService.get('DB_DATABASE'),
  entities: [
    'src/common/entities/attachment.entity.ts',
    'src/common/entities/location.entity.ts',
    'src/settings/entities/*.entity.ts',
  ],
  migrations: ['src/database/migrations/*{.ts,.js}'],
  migrationsRun: false,
  synchronize: false,
  logging: configService.get('DB_LOGGING') === 'true',
  ssl:
    configService.get('NODE_ENV') === 'production'
      ? {
          rejectUnauthorized: false,
        }
      : false,
});
