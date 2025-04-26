import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('google_settings')
export class GoogleSettings extends CoreEntity {
  @Column({ name: 'is_enable', default: false })
  isEnable: boolean;

  @Column({ name: 'tag_manager_id', nullable: true })
  tagManagerId: string;
}
