import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from '../entities/payment.entity';
import { CreatePaymentDto } from '../payment/dto/create-payment.dto';
import { UpdatePaymentDto } from '../payment/dto/update-payment.dto';
import { Estudiante } from '../entities/estudiante.entity';
import { Curso } from '../entities/curso.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    @InjectRepository(Estudiante) private studentRepo: Repository<Estudiante>,
    @InjectRepository(Curso) private courseRepo: Repository<Curso>,
  ) {}

  async create(dto: CreatePaymentDto): Promise<Payment> {
    let student: Estudiante | null = null;

    // Buscar estudiante por matrícula o id
    if (dto.enrollmentNumber) {
      student = await this.studentRepo.findOne({
        where: { enrollmentNumber: dto.enrollmentNumber },
      });
    } else if (dto.studentId) {
      student = await this.studentRepo.findOneBy({ id: dto.studentId });
    }

    if (!student) throw new NotFoundException('Estudiante no encontrado');

    // Curso opcional
    let course: Curso | null = null;
    if (dto.courseId) {
      course = await this.courseRepo.findOneBy({ id: dto.courseId });
      if (!course) throw new NotFoundException('Curso no encontrado');
    }

    const payment = this.paymentRepo.create({
      ...dto,
      student,
      course,
    });

    return this.paymentRepo.save(payment);
  }

  async findAll(): Promise<any[]> {
    const payments = await this.paymentRepo.find({
      relations: ['student', 'course'],
      order: { paymentDate: 'DESC' },
    });

    // devolver datos listos para el front
    return payments.map((p) => ({
      id: p.id,
      studentId: p.student.id,
      studentName: p.student.name,
      enrollmentNumber: p.student.enrollmentNumber,
      courseId: p.course ? p.course.id : null,
      courseName: p.course ? p.course.nombre : null,
      month: p.month,
      year: p.year,
      amount: p.amount,
      paymentDate: p.paymentDate,
      paymentMethod: p.paymentMethod,
      reference: p.reference,
      notes: p.notes,
      status: p.status,
      createdAt: p.createdAt,
    }));
  }

  async findOne(id: number): Promise<Payment> {
    const payment = await this.paymentRepo.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    if (!payment) throw new NotFoundException('Pago no encontrado');
    return payment;
  }

  async update(id: number, dto: UpdatePaymentDto): Promise<Payment> {
    const payment = await this.findOne(id);

    if (dto.enrollmentNumber || dto.studentId) {
      let student: Estudiante | null = null;

      if (dto.enrollmentNumber) {
        student = await this.studentRepo.findOne({
          where: { enrollmentNumber: dto.enrollmentNumber },
        });
      } else if (dto.studentId) {
        student = await this.studentRepo.findOneBy({ id: dto.studentId });
      }

      if (!student) throw new NotFoundException('Estudiante no encontrado');
      payment.student = student;
    }

    if (dto.courseId) {
      const course = await this.courseRepo.findOneBy({ id: dto.courseId });
      if (!course) throw new NotFoundException('Curso no encontrado');
      payment.course = course;
    }

    Object.assign(payment, dto, { studentId: undefined, courseId: undefined });

    return this.paymentRepo.save(payment);
  }

  async remove(id: number): Promise<void> {
    const payment = await this.findOne(id);
    await this.paymentRepo.remove(payment);
  }
}
