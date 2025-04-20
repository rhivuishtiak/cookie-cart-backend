import { ApiProperty, OmitType } from '@nestjs/swagger';
import { IsString, IsNumber, IsBoolean, IsArray } from 'class-validator';
import { Setting } from '../entities/setting.entity';

export class CreateSettingDto extends OmitType(Setting, [
  'id',
  'created_at',
  'updated_at',
]) {
  @ApiProperty({ description: 'The language of the settings' })
  @IsString()
  language: string;

  @ApiProperty({ description: 'List of translated languages', type: [String] })
  @IsArray()
  @IsString({ each: true })
  translated_languages: string[];

  @ApiProperty({ description: 'The currency used' })
  @IsString()
  currency: string;

  @ApiProperty({ description: 'Whether to use AI features' })
  @IsBoolean()
  useAi: boolean;

  @ApiProperty({ description: 'Default AI provider' })
  @IsString()
  defaultAi: string;

  @ApiProperty({ description: 'Site title' })
  @IsString()
  siteTitle: string;

  @ApiProperty({ description: 'Site subtitle' })
  @IsString()
  siteSubtitle: string;

  @ApiProperty({ description: 'Whether the site is under maintenance' })
  @IsBoolean()
  isUnderMaintenance: boolean;

  @ApiProperty({ description: 'Whether to use Google Maps' })
  @IsBoolean()
  useGoogleMap: boolean;

  @ApiProperty({ description: 'Whether to use OTP verification' })
  @IsBoolean()
  useOtp: boolean;

  @ApiProperty({ description: 'Whether to use cash on delivery' })
  @IsBoolean()
  useCashOnDelivery: boolean;

  @ApiProperty({ description: 'Whether to enable payment gateway' })
  @IsBoolean()
  useEnableGateway: boolean;

  @ApiProperty({ description: 'Whether to require email verification' })
  @IsBoolean()
  useMustVerifyEmail: boolean;

  @ApiProperty({ description: 'Whether to allow guest checkout' })
  @IsBoolean()
  guestCheckout: boolean;

  @ApiProperty({ description: 'Whether to enable product reviews' })
  @IsBoolean()
  isProductReview: boolean;

  @ApiProperty({ description: 'Maximum question limit' })
  @IsNumber()
  maximumQuestionLimit: number;

  @ApiProperty({ description: 'Maximum shop distance' })
  @IsNumber()
  maxShopDistance: number;

  @ApiProperty({ description: 'Minimum order amount' })
  @IsNumber()
  minimumOrderAmount: number;

  @ApiProperty({ description: 'Shipping class' })
  @IsNumber()
  shippingClass: number;

  @ApiProperty({ description: 'Tax class' })
  @IsNumber()
  taxClass: number;

  @ApiProperty({ description: 'Signup points' })
  @IsNumber()
  signupPoints: number;

  @ApiProperty({ description: 'Currency to wallet ratio' })
  @IsNumber()
  currencyToWalletRatio: number;
}
