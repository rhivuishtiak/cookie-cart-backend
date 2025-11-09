import {
  Entity,
  Column,
  OneToOne,
  OneToMany,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { SeoSettings } from './seo-settings.entity';
import { Attachment } from 'src/common/entities/attachment.entity';
import { CurrencyOptions } from './currency-options.entity';
import { DeliveryTime } from './delivery-time.entity';
import { ContactDetails } from './contact-details.entity';
import { PaymentGateway } from './payment-gateway.entity';
import { ServerInfo } from './server-info.entity';
import { PushNotification } from './push-notification.entity';
import { SmsEvent } from './sms-event.entity';
import { EmailEvent } from './email-event.entity';
import { GoogleSettings } from './google-settings.entity';
import { FacebookSettings } from './facebook-settings.entity';
import { PromoPopup } from './promo-popup.entity';
import { MaintenanceSettings } from './maintenance-settings.entity';
import { AppSettings } from './app-settings.entity';

@Entity('settings_options')
export class SettingsOptions extends CoreEntity {
  @OneToOne(() => SeoSettings, { cascade: true, eager: true })
  @JoinColumn({ name: 'seo_id' })
  seo: SeoSettings;

  @ManyToOne(() => Attachment, { cascade: true, eager: true })
  @JoinColumn({ name: 'logo_id' })
  logo: Attachment;

  @ManyToOne(() => Attachment, { cascade: true, eager: true })
  @JoinColumn({ name: 'collapse_logo_id' })
  collapseLogo: Attachment;

  @Column({ name: 'use_otp', default: false })
  useOtp: boolean;

  @Column({ name: 'use_google_map', default: false })
  useGoogleMap: boolean;

  @Column({ name: 'enable_terms', default: false })
  enableTerms: boolean;

  @Column({ name: 'is_multi_commission_rate', default: false })
  isMultiCommissionRate: boolean;

  @Column({ name: 'enable_coupons', default: false })
  enableCoupons: boolean;

  @Column({ name: 'enable_review_popup', default: false })
  enableReviewPopup: boolean;

  @Column({ name: 'review_system_value', nullable: true })
  reviewSystemValue: string;

  @Column({ name: 'review_system_name', nullable: true })
  reviewSystemName: string;

  @Column({ name: 'currency' })
  currency: string;

  @OneToOne(() => CurrencyOptions, { cascade: true, eager: true })
  @JoinColumn({ name: 'currency_options_id' })
  currencyOptions: CurrencyOptions;

  @Column({ name: 'tax_class', type: 'numeric', default: 1 })
  taxClass: number;

  @Column({ name: 'site_title' })
  siteTitle: string;

  @Column({ name: 'signup_points', type: 'int', default: 0 })
  signupPoints: number;

  @Column({ name: 'site_subtitle' })
  siteSubtitle: string;

  @Column({ name: 'shipping_class', type: 'int', default: 0 })
  shippingClass: number;

  @OneToMany(() => DeliveryTime, (dt) => dt.settingsOptions, {
    cascade: true,
    eager: true,
  })
  deliveryTime: DeliveryTime[];

  @OneToOne(() => ContactDetails, { cascade: true, eager: true })
  @JoinColumn({ name: 'contact_details_id' })
  contactDetails: ContactDetails;

  /**
   * now renamed (formerly `paymentGateways`)
   */
  @ManyToMany(() => PaymentGateway, { cascade: true, eager: true })
  @JoinTable({
    name: 'settings_options_payment_gateways',
    joinColumn: { name: 'settings_options_id', referencedColumnName: 'id' },
    inverseJoinColumn: {
      name: 'payment_gateway_id',
      referencedColumnName: 'id',
    },
  })
  paymentGateway: PaymentGateway[];

  /**
   * replaced relation → simple string
   */
  @Column({ name: 'default_payment_gateway', type: 'varchar', nullable: true })
  defaultPaymentGateWay: string;

  @Column({ name: 'use_enable_gateway', default: false })
  useEnableGateway: boolean;

  @Column({ name: 'use_cash_on_delivery', default: false })
  useCashOnDelivery: boolean;

  @Column({
    name: 'minimum_order_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  minimumOrderAmount: number;

  @Column({ name: 'free_shipping', default: false })
  freeShipping: boolean;

  @Column({
    name: 'free_shipping_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  freeShippingAmount: number;

  @Column({ name: 'use_must_verify_email', default: false })
  useMustVerifyEmail: boolean;

  @Column({ name: 'maximum_question_limit', type: 'int', default: 0 })
  maximumQuestionLimit: number;

  @Column({ name: 'currency_to_wallet_ratio', type: 'int', default: 1 })
  currencyToWalletRatio: number;

  @Column({ name: 'stripe_card_only', default: false })
  stripeCardOnly: boolean;

  @Column({ name: 'guest_checkout', default: false })
  guestCheckout: boolean;

  @OneToOne(() => ServerInfo, { cascade: true, eager: true })
  @JoinColumn({ name: 'server_info_id' })
  serverInfo: ServerInfo;

  @OneToOne(() => PushNotification, { cascade: true, eager: true })
  @JoinColumn({ name: 'push_notification_id' })
  pushNotification: PushNotification;

  @OneToOne(() => SmsEvent, { cascade: true, eager: true })
  @JoinColumn({ name: 'sms_event_id' })
  smsEvent: SmsEvent;

  @OneToOne(() => EmailEvent, { cascade: true, eager: true })
  @JoinColumn({ name: 'email_event_id' })
  emailEvent: EmailEvent;

  @OneToOne(() => GoogleSettings, {
    cascade: true,
    eager: true,
    nullable: true,
  })
  @JoinColumn({ name: 'google_settings_id' })
  googleSettings: GoogleSettings;

  @OneToOne(() => FacebookSettings, {
    cascade: true,
    eager: true,
    nullable: true,
  })
  @JoinColumn({ name: 'facebook_settings_id' })
  facebookSettings: FacebookSettings;

  @Column({ name: 'use_ai', default: false })
  useAi: boolean;

  @Column({ name: 'default_ai', default: 'default' })
  defaultAi: string;

  @Column({
    name: 'max_shop_distance',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  maxShopDistance: number;

  @Column({ name: 'site_link', nullable: true })
  siteLink: string;

  @Column({ name: 'copyright_text', nullable: true })
  copyrightText: string;

  @Column({ name: 'external_text', nullable: true })
  externalText: string;

  @Column({ name: 'external_link', nullable: true })
  externalLink: string;

  @OneToOne(() => MaintenanceSettings, { cascade: true, eager: true })
  @JoinColumn({ name: 'maintenance_settings_id' })
  maintenanceSettings: MaintenanceSettings;

  @OneToOne(() => PromoPopup, { cascade: true, eager: true })
  @JoinColumn({ name: 'promo_popup_id' })
  promoPopup: PromoPopup;

  @OneToOne(() => AppSettings, { cascade: true, eager: true })
  @JoinColumn({ name: 'app_settings_id' })
  appSettings: AppSettings;
}
