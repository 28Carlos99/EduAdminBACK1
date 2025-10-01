import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grade } from '../entities/grade.entity';
import { CreateGradeDto } from '../grades/dto/create-grade.dto';
import { UpdateGradeDto } from '../grades/dto/update-grade.dto';
import { Estudiante } from '../entities/estudiante.entity';
import { Curso } from '../entities/curso.entity';

@Injectable()
export class GradesService {
  constructor(
    @InjectRepository(Grade) private gradeRepo: Repository<Grade>,
    @InjectRepository(Estudiante) private studentRepo: Repository<Estudiante>,
    @InjectRepository(Curso) private courseRepo: Repository<Curso>,
  ) {}

  private mapGrade(g: Grade) {
    return {
      id: g.id,
      studentId: g.student.id,
      studentName: g.student.name,
      courseId: g.course.id,
      courseName: g.course.nombre,
      score: g.score,
      term: g.term,
      date: g.date,
      observations: g.observations,
    };
  }

  async create(dto: CreateGradeDto) {
    const student = await this.studentRepo.findOneBy({ id: dto.studentId });
    const course = await this.courseRepo.findOneBy({ id: dto.courseId });

    if (!student) throw new NotFoundException('Estudiante no encontrado');
    if (!course) throw new NotFoundException('Curso no encontrado');

    const grade = this.gradeRepo.create({
      ...dto,
      student,
      course,
    });

    const saved = await this.gradeRepo.save(grade);

    // 🔹 devolvemos el formato plano
    return this.mapGrade({ ...saved, student, course });
  }

  async findAll() {
    const grades = await this.gradeRepo.find({
      relations: ['student', 'course'],
      order: { date: 'DESC' },
    });
    return grades.map(this.mapGrade);
  }

  async findOne(id: number) {
    const grade = await this.gradeRepo.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    if (!grade) throw new NotFoundException('Calificación no encontrada');
    return this.mapGrade(grade);
  }

  async update(id: number, dto: UpdateGradeDto) {
    const grade = await this.gradeRepo.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    if (!grade) throw new NotFoundException('Calificación no encontrada');

    if (dto.studentId) {
      const student = await this.studentRepo.findOneBy({ id: dto.studentId });
      if (!student) throw new NotFoundException('Estudiante no encontrado');
      grade.student = student;
    }

    if (dto.courseId) {
      const course = await this.courseRepo.findOneBy({ id: dto.courseId });
      if (!course) throw new NotFoundException('Curso no encontrado');
      grade.course = course;
    }

    Object.assign(grade, {
      ...dto,
      studentId: undefined,
      courseId: undefined,
    });

    const saved = await this.gradeRepo.save(grade);

    return this.mapGrade(saved);
  }

  async remove(id: number): Promise<void> {
    const grade = await this.gradeRepo.findOne({ where: { id } });
    if (!grade) throw new NotFoundException('Calificación no encontrada');
    await this.gradeRepo.remove(grade);
  }
}
