import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DataSource } from 'typeorm';
import SettingsSeeder from 'src/database/seeders/settings.seeder';

(async () => {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource: DataSource = app.get(DataSource);

  const seeders = [new SettingsSeeder()];
  for (const seeder of seeders) {
    console.log(`🛠️ Running seeder: ${typeof seeder}`);
    await seeder.clear(dataSource);
    await seeder.seed(dataSource);
  }

  console.log('✅ Seeding completed successfully');
  await app.close();
  process.exit(0);
})();
