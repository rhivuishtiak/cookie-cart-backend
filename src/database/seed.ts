import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DataSource } from 'typeorm';
import { Logger } from '@nestjs/common';
import { SettingsSeeder } from './seeders/settings.seeder';

/**
 * This script seeds the database with initial data.
 * It uses a unified seeder system that supports both JSON-based and hardcoded seeding.
 */
async function bootstrap() {
  const logger = new Logger('DatabaseSeed');
  logger.log('Starting database seeding process...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  try {
    // Initialize seeders
    const settingsSeeder = new SettingsSeeder();

    // Run seeders in sequence
    logger.log('Running settings seeder...');
    await settingsSeeder.seed(dataSource);
    logger.log('Settings seeder completed successfully');

    logger.log('Database seeding completed successfully');
  } catch (error) {
    logger.error('Database seeding failed');
    logger.error(error.message);
    if (error.stack) {
      logger.error(error.stack);
    }
    throw error;
  } finally {
    await app.close();
  }
}

bootstrap();
