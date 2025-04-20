import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';
import { Setting } from './entities/setting.entity';
import { ContactDetails } from './entities/setting.entity';
import { Location } from './entities/setting.entity';
import { ShopSocials } from './entities/setting.entity';
import { DeliveryTime } from './entities/setting.entity';
import { PaymentGateway } from './entities/setting.entity';
import { LogoSettings } from './entities/setting.entity';
import { SeoSettings } from './entities/setting.entity';
import { ServerInfo } from './entities/setting.entity';
import { CurrencyOptions } from './entities/setting.entity';
import { Maintenance } from './entities/setting.entity';
import { PromoPopup } from './entities/setting.entity';
import { PopUpNotShow } from './entities/setting.entity';
import { EmailEvent } from './entities/setting.entity';
import { SmsEvent } from './entities/setting.entity';
import { GoogleSettings } from './entities/setting.entity';
import { FacebookSettings } from './entities/setting.entity';

const entities = [
  Setting,
  ContactDetails,
  Location,
  ShopSocials,
  DeliveryTime,
  PaymentGateway,
  LogoSettings,
  SeoSettings,
  ServerInfo,
  CurrencyOptions,
  Maintenance,
  PromoPopup,
  PopUpNotShow,
  EmailEvent,
  SmsEvent,
  GoogleSettings,
  FacebookSettings,
];

@Module({
  imports: [TypeOrmModule.forFeature(entities)],
  controllers: [SettingsController],
  providers: [SettingsService],
  exports: [SettingsService],
})
export class SettingsModule {}
