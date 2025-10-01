import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Grade } from './grade.entity';

@Entity('estudiantes')
export class Estudiante {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  enrollmentNumber: string;

  @Column()
  department: string;

  @Column()
  semester: number;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  birthDate: string;

  @Column({ nullable: true })
  emergencyContact: string;

  @Column({ nullable: true })
  emergencyPhone: string;

  @Column({ default: 'active' })
  status: string;

  
  // 🔹 Relación con calificaciones
  @OneToMany(() => Grade, (grade) => grade.student, { eager: false })
  grades: Grade[];
}
