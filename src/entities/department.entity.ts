// src/entities/department.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Profesor } from './profesor.entity';
import { Curso } from './curso.entity';

@Entity('departments')
export class Department {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  head: string; // Director del departamento

  @Column({ default: 'active' })
  status: string;

  // Relación con profesores (un departamento tiene muchos profesores)
  @OneToMany(() => Profesor, (profesor) => profesor.department, { eager: false })
  profesores: Profesor[];

  // Relación con cursos (un departamento tiene muchos cursos)
  @OneToMany(() => Curso, (curso) => curso.departamento, { eager: false })
  cursos: Curso[];
}
