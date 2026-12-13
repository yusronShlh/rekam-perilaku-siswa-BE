
import { Kelas } from '../../../api/kelas/entities/kelas.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Guru {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  nama_lengkap: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  nip: string;


  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  jenis_kelamin: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
  })
  no_telp: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  alamat: string;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
    onUpdate: 'CURRENT_TIMESTAMP(6)',
  })
  updatedAt: Date;

  @OneToOne(() => Kelas, (kelas) => kelas.id)
  kelas: Kelas;

  constructor(partial: Partial<Guru>) {
    Object.assign(this, partial);
  }
}
