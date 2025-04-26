import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { Attachment } from 'src/common/entities/attachment.entity';

@Entity('seo_settings')
export class SeoSettings extends CoreEntity {
  @Column({ name: 'meta_title', nullable: true })
  metaTitle: string;

  @Column({ name: 'meta_description', nullable: true })
  metaDescription: string;

  @Column({ name: 'og_title', nullable: true })
  ogTitle: string;

  @Column({ name: 'og_description', nullable: true })
  ogDescription: string;

  @Column({ name: 'twitter_handle', nullable: true })
  twitterHandle: string;

  @Column({ name: 'twitter_card_type', nullable: true })
  twitterCardType: string;

  @Column({ name: 'meta_tags', type: 'jsonb', nullable: true })
  metaTags: any;

  @Column({ name: 'canonical_url', nullable: true })
  canonicalUrl: string;

  @ManyToOne(() => Attachment, { nullable: true, eager: true })
  @JoinColumn({ name: 'og_image_id' })
  ogImage: Attachment;
}
