import { Entity, Column } from 'typeorm';
import { CoreEntity } from 'src/common/entities/core.entity';

@Entity('server_info')
export class ServerInfo extends CoreEntity {
  @Column({ name: 'memory_limit' })
  memoryLimit: string;

  @Column({ name: 'post_max_size' })
  postMaxSize: number;

  @Column({ name: 'max_input_time' })
  maxInputTime: number;

  @Column({ name: 'max_execution_time' })
  maxExecutionTime: number;

  @Column({ name: 'upload_max_filesize' })
  uploadMaxFilesize: number;
}
