import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';
import { Attachment } from 'src/common/entities/attachment.entity';

@Entity('maintenance_settings')
export class MaintenanceSettings extends CoreEntity {
  @Column({ name: 'title' })
  title: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

  @Column({ name: 'start' })
  start: string;

  @Column({ name: 'until' })
  until: string;

  @Column({ name: 'is_under_maintenance', default: false })
  isUnderMaintenance: boolean;

  @OneToOne(() => Attachment, { cascade: true, eager: true })
  @JoinColumn({ name: 'image_id' })
  image: Attachment;
}
