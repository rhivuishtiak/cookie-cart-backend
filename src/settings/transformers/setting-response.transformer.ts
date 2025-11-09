// import { Setting } from '../entities/setting.entity';
// import { BaseTransformer } from '../../common/transformers/base.transformer';
//
// /**
//  * Transforms Setting entity to match the old JSON response format
//  */
// export class SettingResponseTransformer extends BaseTransformer<Setting, any> {
//   /**
//    * Transform a Setting entity to the old response format
//    * @param setting Setting entity to transform
//    * @returns Transformed response in old format
//    */
//   format(setting: Setting): any {
//     return {
//       id: setting.id,
//       options: {
//         // Basic Settings
//         currency: setting.currency,
//         taxClass: setting.taxClass?.toString(),
//         siteTitle: setting.siteTitle,
//         siteSubtitle: setting.siteSubtitle,
//         shippingClass: setting.shippingClass?.toString(),
//         freeShipping: setting.freeShipping,
//         freeShippingAmount: setting.freeShippingAmount,
//         minimumOrderAmount: setting.minimumOrderAmount,
//         defaultPaymentGateway: setting.defaultPaymentGateway,
//         signupPoints: setting.signupPoints,
//         currencyToWalletRatio: setting.currencyToWalletRatio,
//         isProductReview: setting.isProductReview,
//         useGoogleMap: setting.useGoogleMap,
//         useEnableGateway: setting.useEnableGateway,
//         useCashOnDelivery: setting.useCashOnDelivery,
//         useMustVerifyEmail: setting.useMustVerifyEmail,
//         useOtp: setting.useOtp,
//         maximumQuestionLimit: setting.maximumQuestionLimit,
//         guestCheckout: setting.guestCheckout,
//         StripeCardOnly: setting.StripeCardOnly,
//         useAi: setting.useAi,
//         defaultAi: setting.defaultAi,
//         maxShopDistance: setting.maxShopDistance,
//         isMultiCommissionRate: setting.isMultiCommissionRate,
//         enableTerms: setting.enableTerms,
//         enableCoupons: setting.enableCoupons,
//         enableEmailForDigitalProduct: setting.enableEmailForDigitalProduct,
//         reviewSystem: {
//           value: setting.reviewSystem || null,
//           name:
//             setting.reviewSystem === 'review_single_time'
//               ? 'Give purchased product a review only for one time. (By default)'
//               : 'Default review system',
//         },
//         isUnderMaintenance: setting.isUnderMaintenance,
//         isPromoPopUp: setting.isPromoPopUp,
//
//         // Logo
//         logo: setting.logo
//           ? {
//               id: setting.logo.id,
//               file_name: setting.logo.original?.split('/').pop() || null,
//               thumbnail: setting.logo.thumbnail,
//               original: setting.logo.original,
//             }
//           : null,
//
//         // Contact Details
//         contactDetails: setting.contactDetails
//           ? {
//               contact: setting.contactDetails.contact,
//               website: setting.contactDetails.website,
//               location: setting.contactDetails.location
//                 ? {
//                     lat: parseFloat(
//                       setting.contactDetails.location.lat as unknown as string,
//                     ),
//                     lng: parseFloat(
//                       setting.contactDetails.location.lng as unknown as string,
//                     ),
//                     zip: setting.contactDetails.location.zip,
//                     city: setting.contactDetails.location.city,
//                     state: setting.contactDetails.location.state,
//                     country: setting.contactDetails.location.country,
//                     formattedAddress:
//                       setting.contactDetails.location.formattedAddress,
//                   }
//                 : null,
//               socials:
//                 setting.contactDetails.socials &&
//                 setting.contactDetails.socials.length > 0
//                   ? setting.contactDetails.socials.map((social) => ({
//                       icon: social.icon,
//                       url: social.url,
//                     }))
//                   : [],
//             }
//           : null,
//
//         // SEO Settings
//         seo: setting.seo
//           ? {
//               metaTitle: setting.seo.metaTitle,
//               metaDescription: setting.seo.metaDescription,
//               ogTitle: setting.seo.ogTitle,
//               ogDescription: setting.seo.ogDescription,
//               ogImage: setting.seo.ogImage,
//               twitterHandle: setting.seo.twitterHandle,
//               twitterCardType: setting.seo.twitterCardType,
//               metaTags: setting.seo.metaTags,
//               canonicalUrl: setting.seo.canonicalUrl,
//             }
//           : null,
//
//         // Server Info
//         server_info: setting.server_info
//           ? {
//               memory_limit: setting.server_info.memory_limit,
//               post_max_size: setting.server_info.post_max_size,
//               max_input_time: setting.server_info.max_input_time,
//               max_execution_time: setting.server_info.max_execution_time,
//               upload_max_filesize: setting.server_info.upload_max_filesize,
//             }
//           : null,
//
//         // Currency Options
//         currencyOptions: setting.currencyOptions
//           ? {
//               formation: setting.currencyOptions.formation,
//               fractions: setting.currencyOptions.fractions,
//             }
//           : null,
//
//         // Maintenance Settings
//         maintenance: setting.maintenance
//           ? {
//               title: setting.maintenance.title,
//               description: setting.maintenance.description,
//               start: setting.maintenance.start,
//               until: setting.maintenance.until,
//               image: setting.maintenance.image
//                 ? {
//                     id: setting.maintenance.image.id,
//                     file_name:
//                       setting.maintenance.image.original?.split('/').pop() ||
//                       null,
//                     original: setting.maintenance.image.original,
//                     thumbnail: setting.maintenance.image.thumbnail,
//                   }
//                 : null,
//             }
//           : null,
//
//         // Promo Popup
//         promoPopup: setting.promoPopup
//           ? {
//               title: setting.promoPopup.title,
//               description: setting.promoPopup.description,
//               popUpDelay: setting.promoPopup.popUpDelay,
//               popUpExpiredIn: setting.promoPopup.popUpExpiredIn,
//               isPopUpNotShow: setting.promoPopup.isPopUpNotShow,
//               popUpNotShow: setting.promoPopup.popUpNotShow
//                 ? {
//                     title: setting.promoPopup.popUpNotShow.title,
//                     popUpExpiredIn:
//                       setting.promoPopup.popUpNotShow.popUpExpiredIn,
//                   }
//                 : null,
//               image: setting.promoPopup.image
//                 ? {
//                     id: setting.promoPopup.image.id,
//                     file_name:
//                       setting.promoPopup.image.original?.split('/').pop() ||
//                       null,
//                     original: setting.promoPopup.image.original,
//                     thumbnail: setting.promoPopup.image.thumbnail,
//                   }
//                 : null,
//             }
//           : null,
//
//         // Email Event Settings
//         emailEvent: setting.emailEvent
//           ? {
//               admin: {
//                 refundOrder: setting.emailEvent.admin?.refundOrder || false,
//                 paymentOrder: setting.emailEvent.admin?.paymentOrder || false,
//                 statusChangeOrder:
//                   setting.emailEvent.admin?.statusChangeOrder || false,
//               },
//               vendor: {
//                 refundOrder: setting.emailEvent.vendor?.refundOrder || false,
//                 createReview: setting.emailEvent.vendor?.createReview || false,
//                 paymentOrder: setting.emailEvent.vendor?.paymentOrder || false,
//                 createQuestion:
//                   setting.emailEvent.vendor?.createQuestion || false,
//                 statusChangeOrder:
//                   setting.emailEvent.vendor?.statusChangeOrder || false,
//               },
//               customer: {
//                 refundOrder: setting.emailEvent.customer?.refundOrder || false,
//                 paymentOrder:
//                   setting.emailEvent.customer?.paymentOrder || false,
//                 answerQuestion:
//                   setting.emailEvent.customer?.answerQuestion || false,
//                 statusChangeOrder:
//                   setting.emailEvent.customer?.statusChangeOrder || false,
//               },
//             }
//           : null,
//
//         // SMS Event Settings
//         smsEvent: setting.smsEvent
//           ? {
//               admin: {
//                 refundOrder: setting.smsEvent.admin?.refundOrder || false,
//                 paymentOrder: setting.smsEvent.admin?.paymentOrder || false,
//                 statusChangeOrder:
//                   setting.smsEvent.admin?.statusChangeOrder || false,
//               },
//               vendor: {
//                 refundOrder: setting.smsEvent.vendor?.refundOrder || false,
//                 paymentOrder: setting.smsEvent.vendor?.paymentOrder || false,
//                 statusChangeOrder:
//                   setting.smsEvent.vendor?.statusChangeOrder || false,
//               },
//               customer: {
//                 refundOrder: setting.smsEvent.customer?.refundOrder || false,
//                 paymentOrder: setting.smsEvent.customer?.paymentOrder || false,
//                 statusChangeOrder:
//                   setting.smsEvent.customer?.statusChangeOrder || false,
//               },
//             }
//           : null,
//
//         // Payment Gateways and Delivery Times
//         deliveryTime:
//           setting.deliveryTime && setting.deliveryTime.length > 0
//             ? setting.deliveryTime.map((time) => ({
//                 title: time.title,
//                 description: time.description,
//               }))
//             : [],
//
//         paymentGateway:
//           setting.paymentGateway && setting.paymentGateway.length > 0
//             ? setting.paymentGateway.map((gateway) => ({
//                 name: gateway.name,
//                 title: gateway.title,
//               }))
//             : [],
//       },
//       language: setting.language,
//       created_at: setting.created_at,
//       updated_at: setting.updated_at,
//     };
//   }
//
//   /**
//    * Create a singleton instance of the transformer
//    */
//   private static instance: SettingResponseTransformer;
//
//   /**
//    * Get the singleton instance of the transformer
//    */
//   static getInstance(): SettingResponseTransformer {
//     if (!SettingResponseTransformer.instance) {
//       SettingResponseTransformer.instance = new SettingResponseTransformer();
//     }
//     return SettingResponseTransformer.instance;
//   }
// }
