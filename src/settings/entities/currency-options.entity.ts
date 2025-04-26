import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('currency_options')
export class CurrencyOptions extends CoreEntity {
  @Column({ name: 'formation' })
  formation: string;

  @Column({ name: 'fractions' })
  fractions: number;
}
