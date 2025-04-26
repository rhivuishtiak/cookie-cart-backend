import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { SettingsOptions } from './settings-options.entity';

@Entity('delivery_time')
export class DeliveryTime extends CoreEntity {
  @ManyToOne(() => SettingsOptions, (opt) => opt.deliveryTime, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'settings_options_id' })
  settingsOptions: SettingsOptions;

  @Column({ name: 'title' })
  title: string;

  @Column({ name: 'description' })
  description: string;
}
