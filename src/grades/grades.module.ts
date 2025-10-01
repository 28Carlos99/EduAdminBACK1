import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GradesService } from '../services/grades.service';
import { GradesController } from './grades.controller';
import { Grade } from '../entities/grade.entity';
import { Estudiante } from '../entities/estudiante.entity';
import { Curso } from '../entities/curso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Grade, Estudiante, Curso])],
  controllers: [GradesController],
  providers: [GradesService],
})
export class GradesModule {}
