// src/database/seeders/settings.seeder.ts

import { DataSource } from 'typeorm';
import * as settingsJson from '../../db/pickbazar/settings.json';

import { Attachment } from 'src/common/entities/attachment.entity';
import { Location } from 'src/common/entities/location.entity';
import { ContactDetails } from 'src/settings/entities/contact-details.entity';
import { ShopSocial } from 'src/settings/entities/shop-social.entity';
import { DeliveryTime } from 'src/settings/entities/delivery-time.entity';
import { PaymentGateway } from 'src/settings/entities/payment-gateway.entity';
import { CurrencyOptions } from 'src/settings/entities/currency-options.entity';
import { SeoSettings } from 'src/settings/entities/seo-settings.entity';
import { ServerInfo } from 'src/settings/entities/server-info.entity';
import { PushNotification } from 'src/settings/entities/push-notification.entity';
import { SmsEvent } from 'src/settings/entities/sms-event.entity';
import { EmailAdmin } from 'src/settings/entities/email-admin.entity';
import { EmailVendor } from 'src/settings/entities/email-vendor.entity';
import { EmailCustomer } from 'src/settings/entities/email-customer.entity';
import { EmailEvent } from 'src/settings/entities/email-event.entity';
import { MaintenanceSettings } from 'src/settings/entities/maintenance-settings.entity';
import { PromoPopup } from 'src/settings/entities/promo-popup.entity';
import { AppSettings } from 'src/settings/entities/app-settings.entity';
import { SettingsOptions } from 'src/settings/entities/settings-options.entity';
import { BaseSeeder } from 'src/database/seeders/base.seeder';
import { Setting } from 'src/settings/entities/setting.entity';

export default class SettingsSeeder extends BaseSeeder {
  constructor() {
    super('SettingsSeeder');
  }

  public async seed(dataSource: DataSource): Promise<void> {
    const o = (settingsJson as any).options;
    const lang = (settingsJson as any).language;

    await this.runInTransaction(dataSource, async () => {
      const m = dataSource.manager;

      //
      // 1) Clear out old settings module data
      //
      await m.delete(Setting, {});
      await m.delete(SettingsOptions, {});
      await m.query(`DELETE FROM settings_options_payment_gateways`);
      await m.delete(DeliveryTime, {});
      await m.delete(ShopSocial, {});
      await m.delete(ContactDetails, {});
      await m.delete(EmailEvent, {});
      await m.delete(EmailCustomer, {});
      await m.delete(EmailVendor, {});
      await m.delete(EmailAdmin, {});
      await m.delete(SmsEvent, {});
      await m.delete(PushNotification, {});
      await m.delete(ServerInfo, {});
      await m.delete(CurrencyOptions, {});
      await m.delete(SeoSettings, {});
      await m.delete(PaymentGateway, {});
      await m.delete(MaintenanceSettings, {});
      await m.delete(PromoPopup, {});
      await m.delete(AppSettings, {});

      //
      // 2) Payment gateways
      //
      const pgEntities = [];
      if (Array.isArray(o.paymentGateway)) {
        for (const pg of o.paymentGateway) {
          const ent = m.create(PaymentGateway, {
            name: pg.name,
            title: pg.title,
          });
          pgEntities.push(await m.save(ent));
        }
      }

      //
      // 3) Currency Options
      //
      const currencyOpt = m.create(CurrencyOptions, {
        formation: o.currencyOptions?.formation,
        fractions: o.currencyOptions?.fractions,
      });
      await m.save(currencyOpt);

      //
      // 4) SEO Settings
      //
      const seo = m.create(SeoSettings, {
        metaTitle: o.seo?.metaTitle,
        metaDescription: o.seo?.metaDescription,
        ogTitle: o.seo?.ogTitle,
        ogDescription: o.seo?.ogDescription,
        twitterHandle: o.seo?.twitterHandle,
        twitterCardType: o.seo?.twitterCardType,
        metaTags: o.seo?.metaTags,
        canonicalUrl: o.seo?.canonicalUrl,
        ogImage: o.seo?.ogImage
          ? await m.save(
              m.create(Attachment, {
                original: o.seo.ogImage.original,
                thumbnail: o.seo.ogImage.thumbnail,
              }),
            )
          : null,
      });
      await m.save(seo);

      //
      // 5) Attachments for logo & collapseLogo
      //
      const logo = await m.save(
        m.create(Attachment, {
          original: o.logo.original,
          thumbnail: o.logo.thumbnail,
        }),
      );
      const collapseLogo = await m.save(
        m.create(Attachment, {
          original: o.collapseLogo.original,
          thumbnail: o.collapseLogo.thumbnail,
        }),
      );

      //
      // 6) ContactDetails + Location + ShopSocials
      //
      const loc = await m.save(
        m.create(Location, {
          lat: o.contactDetails.location.lat,
          lng: o.contactDetails.location.lng,
          zip: o.contactDetails.location.zip,
          city: o.contactDetails.location.city,
          state: o.contactDetails.location.state,
          country: o.contactDetails.location.country,
          formattedAddress: o.contactDetails.location.formattedAddress,
        }),
      );
      const contact = m.create(ContactDetails, {
        contact: o.contactDetails.contact,
        emailAddress: o.contactDetails.emailAddress,
        website: o.contactDetails.website,
        location: loc,
      });
      await m.save(contact);

      if (Array.isArray(o.contactDetails.socials)) {
        for (const s of o.contactDetails.socials) {
          await m.save(
            m.create(ShopSocial, {
              url: s.url,
              icon: s.icon,
              contactDetails: contact,
            }),
          );
        }
      }

      //
      // 7) DeliveryTime
      //
      const dtEntities = [];
      if (Array.isArray(o.deliveryTime)) {
        for (const dt of o.deliveryTime) {
          dtEntities.push(
            m.create(DeliveryTime, {
              title: dt.title,
              description: dt.description,
            }),
          );
        }
      }

      //
      // 8) ServerInfo
      //
      const svc = m.create(ServerInfo, {
        uploadMaxFilesize: o.server_info.upload_max_filesize,
        memoryLimit: o.server_info.memory_limit,
        maxExecutionTime: Number(o.server_info.max_execution_time),
        maxInputTime: Number(o.server_info.max_input_time),
        postMaxSize: o.server_info.post_max_size,
      });
      await m.save(svc);

      //
      // 9) PushNotification
      //
      const push = m.create(PushNotification, {
        order: o.pushNotification.all.order,
        message: o.pushNotification.all.message,
        storeNotice: o.pushNotification.all.storeNotice,
      });
      await m.save(push);

      //
      // 10) SMS Event (all flags false by default in your JSON)
      //
      const sms = m.create(SmsEvent, {
        statusChangeOrder: o.smsEvent.admin.statusChangeOrder,
        refundOrder: o.smsEvent.admin.refundOrder,
        paymentOrder: o.smsEvent.admin.paymentOrder,
      });
      await m.save(sms);

      //
      // 11) Email Admin / Vendor / Customer -> EmailEvent
      //
      const eAdmin = await m.save(
        m.create(EmailAdmin, {
          statusChangeOrder: o.emailEvent.admin.statusChangeOrder,
          refundOrder: o.emailEvent.admin.refundOrder,
          paymentOrder: o.emailEvent.admin.paymentOrder,
        }),
      );
      const eVendor = await m.save(
        m.create(EmailVendor, {
          createQuestion: o.emailEvent.vendor.createQuestion,
          statusChangeOrder: o.emailEvent.vendor.statusChangeOrder,
          refundOrder: o.emailEvent.vendor.refundOrder,
          paymentOrder: o.emailEvent.vendor.paymentOrder,
          createReview: o.emailEvent.vendor.createReview,
        }),
      );
      const eCustomer = await m.save(
        m.create(EmailCustomer, {
          statusChangeOrder: o.emailEvent.customer.statusChangeOrder,
          refundOrder: o.emailEvent.customer.refundOrder,
          paymentOrder: o.emailEvent.customer.paymentOrder,
          answerQuestion: o.emailEvent.customer.answerQuestion,
        }),
      );
      const eEvent = await m.save(
        m.create(EmailEvent, {
          admin: eAdmin,
          vendor: eVendor,
          customer: eCustomer,
        }),
      );

      //
      // 12) Google & Facebook Settings
      //
      // const gSettings = await m.save(
      //   m.create(GoogleSettings, {
      //     isEnable: o.googleSettings.isEnable ?? false,
      //     tagManagerId: o.googleSettings.tagManagerId,
      //   }),
      // );
      // const fSettings = await m.save(
      //   m.create(FacebookSettings, {
      //     isEnable: o.facebookSettings.isEnable,
      //     appId: o.facebookSettings.appId,
      //     pageId: o.facebookSettings.pageId,
      //   }),
      // );

      //
      // 13) MaintenanceSettings + its image
      //
      const maintImage = o.maintenance.image
        ? await m.save(
            m.create(Attachment, {
              original: o.maintenance.image.original,
              thumbnail: o.maintenance.image.thumbnail,
            }),
          )
        : null;
      const maint = m.create(MaintenanceSettings, {
        title: o.maintenance.title,
        description: o.maintenance.description,
        start: o.maintenance.start,
        until: o.maintenance.until,
        isUnderMaintenance: o.isUnderMaintenance,
        image: maintImage,
      });
      await m.save(maint);

      //
      // 14) PromoPopup + embedded JSON popUpNotShow + its image
      //
      const promoImage = await m.save(
        m.create(Attachment, {
          original: o.promoPopup.image.original,
          thumbnail: o.promoPopup.image.thumbnail,
        }),
      );
      const promo = m.create(PromoPopup, {
        title: o.promoPopup.title,
        description: o.promoPopup.description,
        popUpDelay: o.promoPopup.popUpDelay,
        popUpExpiredIn: o.promoPopup.popUpExpiredIn,
        isPopUpNotShow: o.promoPopup.isPopUpNotShow,
        popUpNotShow: o.promoPopup.popUpNotShow,
        image: promoImage,
      });
      await m.save(promo);

      //
      // 15) AppSettings
      //
      const appSet = m.create(AppSettings, {
        lastCheckingTime: new Date(o.app_settings.last_checking_time),
        trust: o.app_settings.trust,
      });
      await m.save(appSet);

      //
      // 16) Build & save SettingsOptions
      //
      const opts = m.create(SettingsOptions, {
        seo,
        logo,
        collapseLogo,
        useOtp: o.useOtp,
        useGoogleMap: o.useGoogleMap,
        enableTerms: o.enableTerms,
        isMultiCommissionRate: o.isMultiCommissionRate,
        enableCoupons: o.enableCoupons,
        enableReviewPopup: o.enableReviewPopup,
        reviewSystemValue: o.reviewSystem.value,
        reviewSystemName: o.reviewSystem.name,

        currency: o.currency,
        currencyOptions: currencyOpt,
        taxClass: Number(o.taxClass),
        siteTitle: o.siteTitle,
        signupPoints: o.signupPoints,
        siteSubtitle: o.siteSubtitle,
        shippingClass: Number(o.shippingClass),
        deliveryTime: dtEntities,

        contactDetails: contact,
        paymentGateways: pgEntities,
        defaultPaymentGateway: pgEntities[0] ?? null,
        useEnableGateway: o.useEnableGateway,
        useCashOnDelivery: o.useCashOnDelivery,
        minimumOrderAmount: o.minimumOrderAmount,
        freeShipping: o.freeShipping,
        freeShippingAmount: o.freeShippingAmount,
        useMustVerifyEmail: o.useMustVerifyEmail,
        maximumQuestionLimit: o.maximumQuestionLimit,
        currencyToWalletRatio: o.currencyToWalletRatio,
        stripeCardOnly: o.StripeCardOnly,
        guestCheckout: o.guestCheckout,

        serverInfo: svc,
        pushNotification: push,
        smsEvent: sms,
        emailEvent: eEvent,

        // googleSettings: gSettings,
        // facebookSettings: fSettings,

        useAi: o.useAi,
        defaultAi: o.defaultAi,
        maxShopDistance: o.maxShopDistance,

        siteLink: o.siteLink,
        copyrightText: o.copyrightText,
        externalText: o.externalText,
        externalLink: o.externalLink,

        maintenanceSettings: maint,
        promoPopup: promo,
        appSettings: appSet,
      });

      const savedOpts = await m.save(opts);

      //
      // 17) And finally the root Settings
      //
      const root = m.create(Setting, {
        language: lang,
        // translatedLanguages defaults to empty array
        options: savedOpts,
      });
      await m.save(root);
    });
  }

  public async clear(dataSource: DataSource): Promise<void> {
    // wipe everything under settings modules
    await this.runInTransaction(dataSource, async () => {
      const m = dataSource.manager;
      await m.delete(Setting, {});
      await m.delete(SettingsOptions, {});
      await m.query(`DELETE FROM settings_options_payment_gateways`);
      await m.delete(DeliveryTime, {});
      await m.delete(ShopSocial, {});
      await m.delete(ContactDetails, {});
      await m.delete(EmailEvent, {});
      await m.delete(EmailCustomer, {});
      await m.delete(EmailVendor, {});
      await m.delete(EmailAdmin, {});
      await m.delete(SmsEvent, {});
      await m.delete(PushNotification, {});
      await m.delete(ServerInfo, {});
      await m.delete(CurrencyOptions, {});
      await m.delete(SeoSettings, {});
      await m.delete(PaymentGateway, {});
      await m.delete(MaintenanceSettings, {});
      await m.delete(PromoPopup, {});
      await m.delete(AppSettings, {});
    });
  }
}
