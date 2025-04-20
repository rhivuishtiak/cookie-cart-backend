import {
  Entity,
  Column,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Attachment } from 'src/common/entities/attachment.entity';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('locations')
@Index(['lat', 'lng'])
export class Location extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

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

  @Column()
  formattedAddress: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('contact_details')
@Index(['contact', 'website'])
export class ContactDetails extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  contact: string;

  @Column()
  website: string;

  @OneToOne(() => Location, { cascade: true })
  @JoinColumn()
  location: Location;

  @OneToMany(() => ShopSocials, (social) => social.contactDetails)
  socials: ShopSocials[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('shop_socials')
@Index(['icon'])
export class ShopSocials extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  icon: string;

  @Column()
  url: string;

  @ManyToOne('ContactDetails', 'socials', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contact_details_id' })
  contactDetails: ContactDetails;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('logo_settings')
export class LogoSettings extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  original: string;

  @Column()
  thumbnail: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('seo_settings')
@Index(['metaTitle'])
export class SeoSettings extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  metaTitle: string;

  @Column({ nullable: true })
  metaDescription: string;

  @Column({ nullable: true })
  ogTitle: string;

  @Column({ nullable: true })
  ogDescription: string;

  @OneToOne(() => Attachment, { cascade: true, nullable: true })
  @JoinColumn()
  ogImage: Attachment;

  @Column({ nullable: true })
  twitterHandle: string;

  @Column({ nullable: true })
  twitterCardType: string;

  @Column({ nullable: true })
  metaTags: string;

  @Column({ nullable: true })
  canonicalUrl: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('server_infos')
@Index(['memory_limit'])
export class ServerInfo extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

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

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('currency_options')
@Index(['formation'])
export class CurrencyOptions extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  formation: string;

  @Column()
  fractions: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('maintenance_settings')
export class Maintenance extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Attachment, { cascade: true })
  @JoinColumn()
  image: Attachment;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  start: string;

  @Column()
  until: string;

  @Column()
  isUnderMaintenance: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('popup_not_shows')
export class PopUpNotShow extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  popUpExpiredIn: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('promo_popups')
export class PromoPopup extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Attachment, { cascade: true, nullable: true })
  @JoinColumn()
  image: Attachment;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  popUpDelay: number;

  @Column()
  popUpExpiredIn: number;

  @Column()
  isPopUpNotShow: boolean;

  @OneToOne(() => PopUpNotShow, { cascade: true, nullable: true })
  @JoinColumn()
  popUpNotShow: PopUpNotShow;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('email_admins')
export class EmailAdmin extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('email_vendors')
export class EmailVendor extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  createReview: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  createQuestion: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('email_customers')
export class EmailCustomer extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  answerQuestion: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('email_events')
export class EmailEvent extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => EmailAdmin, { cascade: true })
  @JoinColumn()
  admin: EmailAdmin;

  @OneToOne(() => EmailVendor, { cascade: true })
  @JoinColumn()
  vendor: EmailVendor;

  @OneToOne(() => EmailCustomer, { cascade: true })
  @JoinColumn()
  customer: EmailCustomer;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('sms_admins')
export class SmsAdmin extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('sms_vendors')
export class SmsVendor extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('sms_customers')
export class SmsCustomer extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  refundOrder: boolean;

  @Column({ default: false })
  paymentOrder: boolean;

  @Column({ default: false })
  statusChangeOrder: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('sms_events')
export class SmsEvent extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => SmsAdmin, { cascade: true })
  @JoinColumn()
  admin: SmsAdmin;

  @OneToOne(() => SmsVendor, { cascade: true })
  @JoinColumn()
  vendor: SmsVendor;

  @OneToOne(() => SmsCustomer, { cascade: true })
  @JoinColumn()
  customer: SmsCustomer;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('google_settings')
export class GoogleSettings extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  isEnable: boolean;

  @Column({ nullable: true })
  tagManagerId: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('facebook_settings')
export class FacebookSettings extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: false })
  isEnable: boolean;

  @Column({ nullable: true })
  appId: string;

  @Column({ nullable: true })
  pageId: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('settings')
@Index(['language', 'currency'])
export class Setting extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  language: string;

  @Column('text', { array: true, default: [] })
  translated_languages: string[];

  @Column()
  currency: string;

  @Column()
  currencyToWalletRatio: number;

  @Column()
  defaultAi: string;

  @Column()
  defaultPaymentGateway: string;

  @Column()
  freeShipping: boolean;

  @Column()
  freeShippingAmount: number;

  @Column()
  guestCheckout: boolean;

  @Column()
  isProductReview: boolean;

  @Column()
  maximumQuestionLimit: number;

  @Column({ default: 0 })
  maxShopDistance: number;

  @Column()
  minimumOrderAmount: number;

  @Column()
  shippingClass: number;

  @Column()
  signupPoints: number;

  @Column()
  siteSubtitle: string;

  @Column()
  siteTitle: string;

  @Column()
  StripeCardOnly: boolean;

  @Column()
  taxClass: number;

  @Column()
  useAi: boolean;

  @Column()
  useCashOnDelivery: boolean;

  @Column()
  useEnableGateway: boolean;

  @Column()
  useGoogleMap: boolean;

  @Column()
  useMustVerifyEmail: boolean;

  @Column()
  useOtp: boolean;

  @Column()
  isUnderMaintenance: boolean;

  @Column({ default: false, nullable: true })
  isPromoPopUp: boolean;

  @Column()
  isMultiCommissionRate: boolean;

  @Column({ default: false, nullable: true })
  enableTerms: boolean;

  @Column({ default: false, nullable: true })
  enableCoupons: boolean;

  @Column({ default: false })
  enableEmailForDigitalProduct: boolean;

  @Column({ nullable: true })
  reviewSystem: string;

  @OneToOne(() => ContactDetails, { cascade: true })
  @JoinColumn()
  contactDetails: ContactDetails;

  @OneToOne(() => SeoSettings, { cascade: true })
  @JoinColumn()
  seo: SeoSettings;

  @OneToOne(() => ServerInfo, { cascade: true })
  @JoinColumn()
  server_info: ServerInfo;

  @OneToOne(() => CurrencyOptions, { cascade: true })
  @JoinColumn()
  currencyOptions: CurrencyOptions;

  @OneToOne(() => Maintenance, { cascade: true })
  @JoinColumn()
  maintenance: Maintenance;

  @OneToOne(() => PromoPopup, { cascade: true, nullable: true })
  @JoinColumn()
  promoPopup?: PromoPopup;

  @OneToOne(() => LogoSettings, { cascade: true })
  @JoinColumn()
  logo: LogoSettings;

  @OneToOne(() => EmailEvent, { cascade: true })
  @JoinColumn()
  emailEvent: EmailEvent;

  @OneToOne(() => SmsEvent, { cascade: true })
  @JoinColumn()
  smsEvent: SmsEvent;

  @OneToOne(() => GoogleSettings, { cascade: true })
  @JoinColumn()
  googleSettings: GoogleSettings;

  @OneToOne(() => FacebookSettings, { cascade: true })
  @JoinColumn()
  facebookSettings: FacebookSettings;

  @OneToMany(() => DeliveryTime, (deliveryTime) => deliveryTime.setting)
  deliveryTime: DeliveryTime[];

  @OneToMany(() => PaymentGateway, (paymentGateway) => paymentGateway.setting)
  paymentGateway: PaymentGateway[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('delivery_times')
@Index(['title'])
export class DeliveryTime extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @ManyToOne('Setting', 'deliveryTime', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'setting_id' })
  setting: Setting;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('payment_gateways')
@Index(['name'])
export class PaymentGateway extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  title: string;

  @ManyToOne('Setting', 'paymentGateway', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'setting_id' })
  setting: Setting;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
