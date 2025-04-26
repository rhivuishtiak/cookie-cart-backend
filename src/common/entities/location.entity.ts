import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('locations')
export class Location extends CoreEntity {
  @Column('decimal', { name: 'lat', precision: 10, scale: 8 })
  lat: number;

  @Column('decimal', { name: 'lng', precision: 11, scale: 8 })
  lng: number;

  @Column({ name: 'zip', nullable: true })
  zip: string;

  @Column({ name: 'city', nullable: true })
  city: string;

  @Column({ name: 'state', nullable: true })
  state: string;

  @Column({ name: 'country', nullable: true })
  country: string;

  @Column({ name: 'formatted_address', nullable: true })
  formattedAddress: string;
}
