import { Entity, OneToOne, Column, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { SettingsOptions } from './settings-options.entity';

@Entity('settings')
export class Setting extends CoreEntity {
  @OneToOne(() => SettingsOptions, { cascade: true, eager: true })
  @JoinColumn({ name: 'options_id' })
  options: SettingsOptions;

  @Column({ name: 'language', length: 10 })
  language: string;

  @Column('varchar', {
    name: 'translated_languages',
    array: true,
    default: 'ARRAY[]::varchar[]',
  })
  translatedLanguages: string[];
}
