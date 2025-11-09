import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('email_vendors')
export class EmailVendor extends CoreEntity {
  @Column({ name: 'create_question', default: false })
  createQuestion: boolean;

  @Column({ name: 'status_change_order', default: false })
  statusChangeOrder: boolean;

  @Column({ name: 'refund_order', default: false })
  refundOrder: boolean;

  @Column({ name: 'payment_order', default: false })
  paymentOrder: boolean;

  @Column({ name: 'create_review', default: false })
  createReview: boolean;
}
