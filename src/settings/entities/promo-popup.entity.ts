// src/modules/settings/entities/promo-popup.entity.ts
import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { Attachment } from 'src/common/entities/attachment.entity';

@Entity('promo_popups')
export class PromoPopup extends CoreEntity {
  @Column({ name: 'title' })
  title: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

  @Column({ name: 'pop_up_delay' })
  popUpDelay: number;

  @Column({ name: 'pop_up_expired_in' })
  popUpExpiredIn: number;

  @Column({ name: 'is_pop_up_not_show', default: false })
  isPopUpNotShow: boolean;

  // NEW: embed as JSON instead of relation
  @Column({
    name: 'pop_up_not_show',
    type: 'jsonb',
    nullable: true,
    comment: '{"title":"…","popUpExpiredIn":7}',
  })
  popUpNotShow: {
    title: string;
    popUpExpiredIn: number;
  };

  @OneToOne(() => Attachment, { cascade: true, eager: true })
  @JoinColumn({ name: 'image_id' })
  image: Attachment;
}
