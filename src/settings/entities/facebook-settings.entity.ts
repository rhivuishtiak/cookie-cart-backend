import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('facebook_settings')
export class FacebookSettings extends CoreEntity {
  @Column({ name: 'is_enable', default: false })
  isEnable: boolean;

  @Column({ name: 'app_id', nullable: true })
  appId: string;

  @Column({ name: 'page_id', nullable: true })
  pageId: string;
}
