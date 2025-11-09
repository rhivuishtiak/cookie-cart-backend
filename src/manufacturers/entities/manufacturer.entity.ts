import { CoreEntity } from '../../common/entities/core.entity';
import { Attachment } from '../../common/entities/attachment.entity';
import { Type } from 'src/types/entities/type.entity';
import { ShopSocial } from 'src/settings/entities/shop-social.entity';

export class Manufacturer extends CoreEntity {
  cover_image?: Attachment;
  description?: string;
  image?: Attachment;
  is_approved?: boolean;
  name: string;
  products_count?: number;
  slug?: string;
  socials?: ShopSocial;
  type: Type;
  type_id?: string;
  website?: string;
  language?: string;
  translated_languages?: string[];
}
