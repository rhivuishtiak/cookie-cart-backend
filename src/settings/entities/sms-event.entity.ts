import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('sms_events')
export class SmsEvent extends CoreEntity {
  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;

  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;
}
