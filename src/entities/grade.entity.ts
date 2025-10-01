import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Estudiante } from "./estudiante.entity";
import { Curso } from "./curso.entity";

@Entity("grades")
export class Grade {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Estudiante, (student) => student.grades, { eager: true })
  @JoinColumn({ name: "studentId" })
  student: Estudiante;

  @ManyToOne(() => Curso, (course) => course.grades, { eager: true })
  @JoinColumn({ name: "courseId" })
  course: Curso;

  @Column("decimal", { precision: 4, scale: 2 })
  score: number;

  @Column({ length: 100 })
  term: string;

  @Column({ type: "date" })
  date: string;

  @Column({ nullable: true })
  observations: string;
}
