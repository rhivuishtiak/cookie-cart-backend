import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('payment_gateways')
export class PaymentGateway extends CoreEntity {
  @Column({ name: 'name', unique: true })
  name: string;

  @Column({ name: 'title' })
  title: string;
}
