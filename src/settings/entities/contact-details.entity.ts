import { Entity, Column, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { ShopSocial } from './shop-social.entity';
import { Location } from 'src/common/entities/location.entity';

@Entity('contact_details')
export class ContactDetails extends CoreEntity {
  @Column({ name: 'contact' })
  contact: string;

  @Column({ name: 'email_address', nullable: true })
  emailAddress: string;

  @Column({ name: 'website' })
  website: string;

  @OneToMany(() => ShopSocial, (social) => social.contactDetails, {
    cascade: true,
    eager: true,
  })
  socials: ShopSocial[];

  @OneToOne(() => Location, { cascade: true, eager: true })
  @JoinColumn({ name: 'location_id' })
  location: Location;
}
