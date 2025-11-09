import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('app_settings')
export class AppSettings extends CoreEntity {
  @Column({ name: 'last_checking_time', type: 'timestamp' })
  lastCheckingTime: Date;

  @Column({ name: 'trust', default: false })
  trust: boolean;
}
