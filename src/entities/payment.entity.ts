import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Estudiante } from './estudiante.entity';
import { Curso } from './curso.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Estudiante, { eager: true })
  student: Estudiante;

  // 🔹 Guardamos también la matrícula explícitamente
  @Column()
  enrollmentNumber: string;

  @ManyToOne(() => Curso, { eager: true, nullable: true })
  course: Curso;

  @Column()
  month: string; // "01", "02", etc.

  @Column()
  year: string;

  @Column('decimal', { precision: 12, scale: 2 })
  amount: number;

  @Column({ type: 'date' })
  paymentDate: string;

  @Column()
  paymentMethod: string; // efectivo, transferencia, tarjeta...

  @Column({ nullable: true })
  reference: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ default: 'paid' })
  status: string; // paid | pending | overdue

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
