import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('attachments')
export class Attachment extends CoreEntity {
  @Column({ nullable: true })
  thumbnail: string;

  @Column({ nullable: true })
  original: string;
}
