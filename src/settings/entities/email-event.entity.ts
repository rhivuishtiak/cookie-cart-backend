import { Entity, OneToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { EmailAdmin } from './email-admin.entity';
import { EmailVendor } from './email-vendor.entity';
import { EmailCustomer } from './email-customer.entity';

@Entity('email_events')
export class EmailEvent extends CoreEntity {
  @OneToOne(() => EmailAdmin, { cascade: true, eager: true })
  @JoinColumn({ name: 'admin_id' })
  admin: EmailAdmin;

  @OneToOne(() => EmailVendor, { cascade: true, eager: true })
  @JoinColumn({ name: 'vendor_id' })
  vendor: EmailVendor;

  @OneToOne(() => EmailCustomer, { cascade: true, eager: true })
  @JoinColumn({ name: 'customer_id' })
  customer: EmailCustomer;
}
