import {
  Entity,
  Column,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Attachment } from 'src/common/entities/attachment.entity';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('locations')
@Index(['lat', 'lng'])
export class Location extends CoreEntity {
  @Column('decimal', { precision: 10, scale: 8 })
  lat: number;

  @Column('decimal', { precision: 11, scale: 8 })
  lng: number;

  @Column({ nullable: true })
  city: string;

  @Column()
  state: string;

  @Column()
  country: string;

  @Column({ nullable: true })
  zip: string;

  @Column({ name: 'formatted_address' })
  formattedAddress: string;
}

@Entity('contact_details')
@Index(['contact', 'website'])
export class ContactDetails extends CoreEntity {
  @Column()
  contact: string;

  @Column()
  website: string;

  @OneToOne(() => Location, { cascade: true })
  @JoinColumn({ name: 'location_id' })
  location: Location;

  @OneToMany(() => ShopSocials, (social) => social.contactDetails)
  socials: ShopSocials[];
}

@Entity('shop_socials')
@Index(['icon'])
export class ShopSocials extends CoreEntity {
  @Column()
  icon: string;

  @Column()
  url: string;

  @ManyToOne('ContactDetails', 'socials', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contact_details_id' })
  contactDetails: ContactDetails;
}

@Entity('logo_settings')
export class LogoSettings extends CoreEntity {
  @Column()
  original: string;

  @Column()
  thumbnail: string;
}

@Entity('seo_settings')
@Index(['metaTitle'])
export class SeoSettings extends CoreEntity {
  @Column({ name: 'meta_title', nullable: true })
  metaTitle: string;

  @Column({ name: 'meta_description', nullable: true })
  metaDescription: string;

  @Column({ name: 'og_title', nullable: true })
  ogTitle: string;

  @Column({ name: 'og_description', nullable: true })
  ogDescription: string;

  @OneToOne(() => Attachment, { cascade: true, nullable: true })
  @JoinColumn({ name: 'og_image_id' })
  ogImage: Attachment;

  @Column({ name: 'twitter_handle', nullable: true })
  twitterHandle: string;

  @Column({ name: 'twitter_card_type', nullable: true })
  twitterCardType: string;

  @Column({ name: 'meta_tags', nullable: true })
  metaTags: string;

  @Column({ name: 'canonical_url', nullable: true })
  canonicalUrl: string;
}

@Entity('server_infos')
@Index(['memory_limit'])
export class ServerInfo extends CoreEntity {
  @Column()
  memory_limit: string;

  @Column()
  post_max_size: number;

  @Column()
  max_input_time: string;

  @Column()
  max_execution_time: string;

  @Column()
  upload_max_filesize: number;
}

@Entity('currency_options')
@Index(['formation'])
export class CurrencyOptions extends CoreEntity {
  @Column()
  formation: string;

  @Column()
  fractions: number;
}

@Entity('maintenance_settings')
export class Maintenance extends CoreEntity {
  @OneToOne(() => Attachment, { cascade: true })
  @JoinColumn({ name: 'image_id' })
  image: Attachment;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  start: string;

  @Column()
  until: string;

  @Column({ name: 'is_under_maintenance' })
  isUnderMaintenance: boolean;
}

@Entity('popup_not_shows')
export class PopUpNotShow extends CoreEntity {
  @Column()
  title: string;

  @Column({ name: 'pop_up_expired_in' })
  popUpExpiredIn: number;
}

@Entity('promo_popups')
export class PromoPopup extends CoreEntity {
  @OneToOne(() => Attachment, { cascade: true, nullable: true })
  @JoinColumn({ name: 'image_id' })
  image: Attachment;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({ name: 'pop_up_delay' })
  popUpDelay: number;

  @Column({ name: 'pop_up_expired_in' })
  popUpExpiredIn: number;

  @Column({ name: 'is_pop_up_not_show' })
  isPopUpNotShow: boolean;

  @OneToOne(() => PopUpNotShow, { cascade: true, nullable: true })
  @JoinColumn({ name: 'pop_up_not_show_id' })
  popUpNotShow: PopUpNotShow;
}

@Entity('email_admins')
export class EmailAdmin extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('email_vendors')
export class EmailVendor extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'create_review', default: false })
  createReview: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'create_question', default: false })
  createQuestion: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('email_customers')
export class EmailCustomer extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'answer_question', default: false })
  answerQuestion: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('email_events')
export class EmailEvent extends CoreEntity {
  @OneToOne(() => EmailAdmin, { cascade: true })
  @JoinColumn({ name: 'admin_id' })
  admin: EmailAdmin;

  @OneToOne(() => EmailVendor, { cascade: true })
  @JoinColumn({ name: 'vendor_id' })
  vendor: EmailVendor;

  @OneToOne(() => EmailCustomer, { cascade: true })
  @JoinColumn({ name: 'customer_id' })
  customer: EmailCustomer;
}

@Entity('sms_admins')
export class SmsAdmin extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('sms_vendors')
export class SmsVendor extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('sms_customers')
export class SmsCustomer extends CoreEntity {
  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;
}

@Entity('sms_events')
export class SmsEvent extends CoreEntity {
  @OneToOne(() => SmsAdmin, { cascade: true })
  @JoinColumn({ name: 'admin_id' })
  admin: SmsAdmin;

  @OneToOne(() => SmsVendor, { cascade: true })
  @JoinColumn({ name: 'vendor_id' })
  vendor: SmsVendor;

  @OneToOne(() => SmsCustomer, { cascade: true })
  @JoinColumn({ name: 'customer_id' })
  customer: SmsCustomer;
}

@Entity('google_settings')
export class GoogleSettings extends CoreEntity {
  @Column({ name: 'is_enable', default: false })
  isEnable: boolean;

  @Column({ name: 'tag_manager_id', nullable: true })
  tagManagerId: string;
}

@Entity('facebook_settings')
export class FacebookSettings extends CoreEntity {
  @Column({ name: 'is_enable', default: false })
  isEnable: boolean;

  @Column({ name: 'app_id', nullable: true })
  appId: string;

  @Column({ name: 'page_id', nullable: true })
  pageId: string;
}

@Entity('settings')
@Index(['language', 'currency'])
export class Setting extends CoreEntity {
  @Column()
  language: string;

  @Column('text', { array: true, default: [] })
  translated_languages: string[];

  @Column()
  currency: string;

  @Column({ name: 'currency_to_wallet_ratio' })
  currencyToWalletRatio: number;

  @Column({ name: 'default_ai' })
  defaultAi: string;

  @Column({ name: 'default_payment_gateway' })
  defaultPaymentGateway: string;

  @Column({ name: 'free_shipping' })
  freeShipping: boolean;

  @Column({ name: 'free_shipping_amount' })
  freeShippingAmount: number;

  @Column({ name: 'guest_checkout' })
  guestCheckout: boolean;

  @Column({ name: 'is_product_review' })
  isProductReview: boolean;

  @Column({ name: 'maximum_question_limit' })
  maximumQuestionLimit: number;

  @Column({ name: 'max_shop_distance', default: 0, nullable: true })
  maxShopDistance: number;

  @Column({ name: 'minimum_order_amount' })
  minimumOrderAmount: number;

  @Column({ name: 'shipping_class' })
  shippingClass: number;

  @Column({ name: 'signup_points' })
  signupPoints: number;

  @Column({ name: 'site_subtitle' })
  siteSubtitle: string;

  @Column({ name: 'site_title' })
  siteTitle: string;

  @Column({ name: 'stripe_card_only' })
  StripeCardOnly: boolean;

  @Column({ name: 'tax_class' })
  taxClass: number;

  @Column({ name: 'use_ai' })
  useAi: boolean;

  @Column({ name: 'use_cash_on_delivery' })
  useCashOnDelivery: boolean;

  @Column({ name: 'use_enable_gateway' })
  useEnableGateway: boolean;

  @Column({ name: 'use_google_map' })
  useGoogleMap: boolean;

  @Column({ name: 'use_must_verify_email' })
  useMustVerifyEmail: boolean;

  @Column({ name: 'use_otp' })
  useOtp: boolean;

  @Column({ name: 'is_under_maintenance' })
  isUnderMaintenance: boolean;

  @Column({ name: 'is_promo_pop_up', default: false, nullable: true })
  isPromoPopUp: boolean;

  @Column({ name: 'is_multi_commission_rate' })
  isMultiCommissionRate: boolean;

  @Column({ name: 'enable_terms', default: false, nullable: true })
  enableTerms: boolean;

  @Column({ name: 'enable_coupons', default: false, nullable: true })
  enableCoupons: boolean;

  @Column({ name: 'enable_email_for_digital_product', default: false })
  enableEmailForDigitalProduct: boolean;

  @Column({ name: 'review_system', nullable: true })
  reviewSystem: string;

  @OneToOne(() => ContactDetails, { cascade: true })
  @JoinColumn({ name: 'contact_details_id' })
  contactDetails: ContactDetails;

  @OneToOne(() => SeoSettings, { cascade: true })
  @JoinColumn({ name: 'seo_settings_id' })
  seo: SeoSettings;

  @OneToOne(() => ServerInfo, { cascade: true })
  @JoinColumn({ name: 'server_info_id' })
  server_info: ServerInfo;

  @OneToOne(() => CurrencyOptions, { cascade: true })
  @JoinColumn({ name: 'currency_options_id' })
  currencyOptions: CurrencyOptions;

  @OneToOne(() => Maintenance, { cascade: true })
  @JoinColumn({ name: 'maintenance_settings_id' })
  maintenance: Maintenance;

  @OneToOne(() => PromoPopup, { cascade: true, nullable: true })
  @JoinColumn({ name: 'promo_popup_id' })
  promoPopup?: PromoPopup;

  @OneToOne(() => LogoSettings, { cascade: true })
  @JoinColumn({ name: 'logo_settings_id' })
  logo: LogoSettings;

  @OneToOne(() => EmailEvent, { cascade: true })
  @JoinColumn({ name: 'email_event_id' })
  emailEvent: EmailEvent;

  @OneToOne(() => SmsEvent, { cascade: true })
  @JoinColumn({ name: 'sms_event_id' })
  smsEvent: SmsEvent;

  @OneToOne(() => GoogleSettings, { cascade: true })
  @JoinColumn({ name: 'google_settings_id' })
  googleSettings: GoogleSettings;

  @OneToOne(() => FacebookSettings, { cascade: true })
  @JoinColumn({ name: 'facebook_settings_id' })
  facebookSettings: FacebookSettings;

  @OneToMany(() => DeliveryTime, (deliveryTime) => deliveryTime.setting, {
    cascade: true,
    eager: true,
  })
  deliveryTime: DeliveryTime[];

  @OneToMany(() => PaymentGateway, (paymentGateway) => paymentGateway.setting, {
    cascade: true,
    eager: true,
  })
  paymentGateway: PaymentGateway[];
}

@Entity('delivery_times')
@Index(['title'])
export class DeliveryTime extends CoreEntity {
  @Column()
  title: string;

  @Column()
  description: string;

  @ManyToOne(() => Setting, (setting) => setting.deliveryTime, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'setting_id' })
  setting: Setting;
}

@Entity('payment_gateways')
@Index(['name'])
export class PaymentGateway extends CoreEntity {
  @Column()
  name: string;

  @Column()
  title: string;

  @ManyToOne(() => Setting, (setting) => setting.paymentGateway, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'setting_id' })
  setting: Setting;
}
