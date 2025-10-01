import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Profesor } from './profesor.entity';
import { Grade } from './grade.entity';

@Entity('cursos')
export class Curso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  codigo: string;

  @Column()
  departamento: string;

  @Column()
  creditos: number;

  @Column()
  capacidad: number;

  @Column({ default: 'Activo' })
  estado: string;

  @Column()
  horario: string;

  @Column({ nullable: true })
  descripcion: string;

  // Relación con Profesor
  @ManyToOne(() => Profesor, (profesor) => profesor.cursos, { eager: true })
  profesor: Profesor;

  // 🔹 Relación con calificaciones
  @OneToMany(() => Grade, (grade) => grade.course, { eager: false })
  grades: Grade[];
}
