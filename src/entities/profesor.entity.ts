import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Curso } from '../entities/curso.entity';

@Entity()
export class Profesor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  department: string;

  @Column()
  specialization: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  hireDate: string;

  @Column({ nullable: true })
  salary: string;

  @Column({ default: 'active' })
  status: string;

  // Relación con Curso (se tipa correctamente el "curso")
  @OneToMany(() => Curso, (curso: Curso) => curso.profesor)
  cursos: Curso[];
}
