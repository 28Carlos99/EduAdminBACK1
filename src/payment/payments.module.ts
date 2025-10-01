import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from '../services/payments.service';
import { Payment } from '../entities/payment.entity';
import { Estudiante } from '../entities/estudiante.entity';
import { Curso } from '../entities/curso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, Estudiante, Curso])],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
