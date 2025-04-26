import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('push_notifications')
export class PushNotification extends CoreEntity {
  @Column({ name: 'order', default: false })
  order: boolean;

  @Column({ name: 'message', default: false })
  message: boolean;

  @Column({ name: 'store_notice', default: false })
  storeNotice: boolean;
}
