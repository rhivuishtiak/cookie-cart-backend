import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../migrations/*{.ts,.js}'],
        // migrationsRun: configService.get('NODE_ENV') === 'prod',
        // synchronize: configService.get('NODE_ENV') !== 'prod',
        migrationsRun: false,
        synchronize: false,
        logging: configService.get('DB_LOGGING') === 'true',
        ssl:
          configService.get('NODE_ENV') === 'production'
            ? {
                rejectUnauthorized: false,
              }
            : false,
        poolSize: 10,
        extra: {
          max: 20,
          connectionTimeoutMillis: 2000,
          idleTimeoutMillis: 30000,
        },
        retryAttempts: 3,
        retryDelay: 3000,
        autoLoadEntities: true,
      }),
      dataSourceFactory: async (options) => {
        const dataSource = new DataSource(options);
        await dataSource.initialize();
        return dataSource;
      },
    }),
    TerminusModule,
  ],
  controllers: [HealthController],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
