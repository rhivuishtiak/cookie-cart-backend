import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { ContactDetails } from './contact-details.entity';

@Entity('shop_socials')
export class ShopSocial extends CoreEntity {
  @ManyToOne(() => ContactDetails, (cd) => cd.socials, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'contact_details_id' })
  contactDetails: ContactDetails;

  @Column({ name: 'url' })
  url: string;

  @Column({ name: 'icon' })
  icon: string;
}
