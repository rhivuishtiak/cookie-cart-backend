import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';
import { Setting } from './entities/setting.entity';
import { SettingsOptions } from './entities/settings-options.entity';
import { DeliveryTime } from './entities/delivery-time.entity';
import { ContactDetails } from './entities/contact-details.entity';
import { ShopSocial } from './entities/shop-social.entity';
import { Location } from 'src/common/entities/location.entity';
import { Attachment } from 'src/common/entities/attachment.entity';
import { SeoSettings } from './entities/seo-settings.entity';
import { CurrencyOptions } from './entities/currency-options.entity';
import { PaymentGateway } from './entities/payment-gateway.entity';
import { EmailEvent } from './entities/email-event.entity';
import { EmailAdmin } from './entities/email-admin.entity';
import { EmailVendor } from './entities/email-vendor.entity';
import { EmailCustomer } from './entities/email-customer.entity';
import { GoogleSettings } from './entities/google-settings.entity';
import { FacebookSettings } from './entities/facebook-settings.entity';
import { ServerInfo } from './entities/server-info.entity';
import { PushNotification } from './entities/push-notification.entity';
import { SmsEvent } from './entities/sms-event.entity';
import { MaintenanceSettings } from './entities/maintenance-settings.entity';
import { PromoPopup } from './entities/promo-popup.entity';
import { AppSettings } from './entities/app-settings.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Setting,
      SettingsOptions,
      DeliveryTime,
      ContactDetails,
      ShopSocial,
      Location,
      Attachment,
      SeoSettings,
      CurrencyOptions,
      PaymentGateway,
      EmailEvent,
      EmailAdmin,
      EmailVendor,
      EmailCustomer,
      GoogleSettings,
      FacebookSettings,
      ServerInfo,
      PushNotification,
      SmsEvent,
      MaintenanceSettings,
      PromoPopup,
      AppSettings,
    ]),
  ],
  controllers: [SettingsController],
  providers: [SettingsService],
  exports: [SettingsService],
})
export class SettingsModule {}
