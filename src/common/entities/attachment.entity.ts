import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('attachment')
export class Attachment extends CoreEntity {
  @Column({ nullable: true })
  thumbnail: string;

  @Column({ nullable: true })
  original: string;
}
