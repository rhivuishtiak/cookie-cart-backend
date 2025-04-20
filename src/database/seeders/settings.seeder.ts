import { DataSource } from 'typeorm';
import { Setting } from '../../settings/entities/setting.entity';
import { DeliveryTime } from '../../settings/entities/setting.entity';
import { PaymentGateway } from '../../settings/entities/setting.entity';
import { ContactDetails } from '../../settings/entities/setting.entity';
import { Location } from '../../settings/entities/setting.entity';
import { ShopSocials } from '../../settings/entities/setting.entity';
import { SeoSettings } from '../../settings/entities/setting.entity';
import { ServerInfo } from '../../settings/entities/setting.entity';
import { CurrencyOptions } from '../../settings/entities/setting.entity';
import { Maintenance } from '../../settings/entities/setting.entity';
import { PromoPopup } from '../../settings/entities/setting.entity';
import { PopUpNotShow } from '../../settings/entities/setting.entity';
import { LogoSettings } from '../../settings/entities/setting.entity';
import { EmailEvent } from '../../settings/entities/setting.entity';
import { EmailAdmin } from '../../settings/entities/setting.entity';
import { EmailVendor } from '../../settings/entities/setting.entity';
import { EmailCustomer } from '../../settings/entities/setting.entity';
import { SmsEvent } from '../../settings/entities/setting.entity';
import { SmsAdmin } from '../../settings/entities/setting.entity';
import { SmsVendor } from '../../settings/entities/setting.entity';
import { SmsCustomer } from '../../settings/entities/setting.entity';
import { GoogleSettings } from '../../settings/entities/setting.entity';
import { FacebookSettings } from '../../settings/entities/setting.entity';
import { BaseSeeder } from './base.seeder';
import { JsonSeederHelper } from './json.seeder.helper';
import * as path from 'path';

export class SettingsSeeder extends BaseSeeder {
  private jsonHelper: JsonSeederHelper;

  constructor() {
    super('SettingsSeeder');
    this.jsonHelper = new JsonSeederHelper(
      path.join(__dirname, '../../db/pickbazar'),
    );
  }

  async clear(dataSource: DataSource): Promise<void> {
    await this.runInTransaction(dataSource, async () => {
      const repositories = [
        Setting,
        DeliveryTime,
        PaymentGateway,
        ContactDetails,
        Location,
        ShopSocials,
        SeoSettings,
        ServerInfo,
        CurrencyOptions,
        Maintenance,
        PromoPopup,
        PopUpNotShow,
        LogoSettings,
        EmailEvent,
        EmailAdmin,
        EmailVendor,
        EmailCustomer,
        SmsEvent,
        SmsAdmin,
        SmsVendor,
        SmsCustomer,
        GoogleSettings,
        FacebookSettings,
      ];

      for (const entity of repositories) {
        await dataSource.getRepository(entity).delete({});
      }
    });
  }

  async seed(dataSource: DataSource): Promise<void> {
    await this.runInTransaction(dataSource, async () => {
      // First, clear existing data
      await this.clear(dataSource);

      // Seed from JSON with transformation
      await this.jsonHelper.seedFromJson(
        dataSource,
        'Setting',
        'settings.json',
        (data) => {
          // Transform the JSON data to match our entity structure
          const options = data.options;

          return {
            // Basic Settings
            language: data.language,
            translated_languages: options.translated_languages || [],
            currency: options.currency,
            currencyToWalletRatio: options.currencyToWalletRatio,
            defaultAi: options.defaultAi,
            defaultPaymentGateway: 'stripe',
            freeShipping: options.freeShipping,
            freeShippingAmount: options.freeShippingAmount,
            guestCheckout: options.guestCheckout,
            isProductReview: options.isProductReview,
            maximumQuestionLimit: options.maximumQuestionLimit,
            maxShopDistance: options.maxShopDistance ?? 0,
            minimumOrderAmount: options.minimumOrderAmount,
            shippingClass: parseInt(options.shippingClass),
            signupPoints: options.signupPoints,
            siteSubtitle: options.siteSubtitle,
            siteTitle: options.siteTitle,
            StripeCardOnly: options.StripeCardOnly,
            taxClass: parseInt(options.taxClass),
            useAi: options.useAi,
            useCashOnDelivery: options.useCashOnDelivery,
            useEnableGateway: options.useEnableGateway,
            useGoogleMap: options.useGoogleMap,
            useMustVerifyEmail: options.useMustVerifyEmail,
            useOtp: options.useOtp,
            isUnderMaintenance: options.isUnderMaintenance,
            isPromoPopUp: options.isPromoPopUp,
            isMultiCommissionRate: options.isMultiCommissionRate,
            enableTerms: options.enableTerms,
            enableCoupons: options.enableCoupons,
            enableEmailForDigitalProduct:
              options.enableEmailForDigitalProduct || false,
            reviewSystem: options.reviewSystem?.value || 'default',
            siteLink: options.siteLink,
            copyrightText: options.copyrightText,
            externalText: options.externalText,
            externalLink: options.externalLink,

            // Contact Details
            contactDetails: {
              contact: options.contactDetails.contact,
              website: options.contactDetails.website,
              location: {
                lat: options.contactDetails.location.lat,
                lng: options.contactDetails.location.lng,
                city: options.contactDetails.location.city,
                state: options.contactDetails.location.state,
                country: options.contactDetails.location.country,
                zip: options.contactDetails.location.zip,
                formattedAddress:
                  options.contactDetails.location.formattedAddress,
              },
              socials: options.contactDetails.socials.map((social) => ({
                icon: social.icon,
                url: social.url,
              })),
            },

            // SEO Settings
            seo: {
              metaTitle: options.seo.metaTitle,
              metaDescription: options.seo.metaDescription,
              ogTitle: options.seo.ogTitle,
              ogDescription: options.seo.ogDescription,
              ogImage: options.seo.ogImage,
              twitterHandle: options.seo.twitterHandle,
              twitterCardType: options.seo.twitterCardType,
              metaTags: options.seo.metaTags,
              canonicalUrl: options.seo.canonicalUrl,
            },

            // Server Info
            server_info: {
              memory_limit: options.server_info.memory_limit,
              post_max_size: options.server_info.post_max_size,
              max_input_time: options.server_info.max_input_time,
              max_execution_time: options.server_info.max_execution_time,
              upload_max_filesize: options.server_info.upload_max_filesize,
            },

            // Currency Options
            currencyOptions: {
              formation: options.currencyOptions.formation,
              fractions: options.currencyOptions.fractions,
            },

            // Maintenance Settings
            maintenance: {
              title: options.maintenance.title,
              description: options.maintenance.description,
              start: options.maintenance.start,
              until: options.maintenance.until,
              isUnderMaintenance: options.isUnderMaintenance,
              buttonTitleOne: options.maintenance.buttonTitleOne,
              buttonTitleTwo: options.maintenance.buttonTitleTwo,
              newsLetterTitle: options.maintenance.newsLetterTitle,
              newsLetterDescription: options.maintenance.newsLetterDescription,
              aboutUsTitle: options.maintenance.aboutUsTitle,
              aboutUsDescription: options.maintenance.aboutUsDescription,
              isOverlayColor: options.maintenance.isOverlayColor,
              overlayColor: options.maintenance.overlayColor,
              overlayColorRange: options.maintenance.overlayColorRange,
            },

            // Promo Popup Settings
            promoPopup: {
              title: options.promoPopup.title,
              description: options.promoPopup.description,
              popUpDelay: options.promoPopup.popUpDelay,
              popUpExpiredIn: options.promoPopup.popUpExpiredIn,
              isPopUpNotShow: options.promoPopup.isPopUpNotShow,
              popUpNotShow: {
                title: options.promoPopup.popUpNotShow.title,
                popUpExpiredIn: options.promoPopup.popUpNotShow.popUpExpiredIn,
              },
            },

            // Logo Settings
            logo: {
              original: options.logo.original,
              thumbnail: options.logo.thumbnail,
            },

            // Email Event Settings
            emailEvent: {
              admin: {
                refundOrder: options.emailEvent.admin.refundOrder,
                paymentOrder: options.emailEvent.admin.paymentOrder,
                statusChangeOrder: options.emailEvent.admin.statusChangeOrder,
              },
              vendor: {
                refundOrder: options.emailEvent.vendor.refundOrder,
                createReview: options.emailEvent.vendor.createReview,
                paymentOrder: options.emailEvent.vendor.paymentOrder,
                createQuestion: options.emailEvent.vendor.createQuestion,
                statusChangeOrder: options.emailEvent.vendor.statusChangeOrder,
              },
              customer: {
                refundOrder: options.emailEvent.customer.refundOrder,
                paymentOrder: options.emailEvent.customer.paymentOrder,
                answerQuestion: options.emailEvent.customer.answerQuestion,
                statusChangeOrder:
                  options.emailEvent.customer.statusChangeOrder,
              },
            },

            // SMS Event Settings
            smsEvent: {
              admin: {
                refundOrder: options.smsEvent.admin.refundOrder,
                paymentOrder: options.smsEvent.admin.paymentOrder,
                statusChangeOrder: options.smsEvent.admin.statusChangeOrder,
              },
              vendor: {
                refundOrder: options.smsEvent.vendor.refundOrder,
                paymentOrder: options.smsEvent.vendor.paymentOrder,
                statusChangeOrder: options.smsEvent.vendor.statusChangeOrder,
              },
              customer: {
                refundOrder: options.smsEvent.customer.refundOrder,
                paymentOrder: options.smsEvent.customer.paymentOrder,
                statusChangeOrder: options.smsEvent.customer.statusChangeOrder,
              },
            },

            // Delivery and Payment Settings
            deliveryTime: options.deliveryTime.map((time) => ({
              title: time.title,
              description: time.description,
            })),
            paymentGateway: options.paymentGateway.map((gateway) => ({
              name: gateway.name,
              title: gateway.title,
            })),

            // Google Settings
            googleSettings: {
              isEnable: options.googleSettings?.isEnable || false,
              tagManagerId: options.googleSettings?.tagManagerId || '',
            },

            // Facebook Settings
            facebookSettings: {
              isEnable: options.facebookSettings?.isEnable || false,
              appId: options.facebookSettings?.appId || '',
              pageId: options.facebookSettings?.pageId || '',
            },
          };
        },
      );
    });
  }
}
