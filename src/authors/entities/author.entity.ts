import { CoreEntity } from 'src/common/entities/core.entity';
import { Attachment } from 'src/common/entities/attachment.entity';
import { ShopSocial } from 'src/settings/entities/shop-social.entity';

export class Author extends CoreEntity {
  bio?: string;
  born?: string;
  cover_image?: Attachment;
  death?: string;
  image?: Attachment;
  is_approved?: boolean;
  languages?: string;
  name: string;
  products_count?: number;
  quote?: string;
  slug?: string;
  socials?: ShopSocial;
  language?: string;
  translated_languages?: string[];
}
