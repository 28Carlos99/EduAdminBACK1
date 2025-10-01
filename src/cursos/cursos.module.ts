import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Curso } from '../entities/curso.entity';
import { Profesor } from '../entities/profesor.entity';
import { CursosService } from '../services/cursos.service';
import { CursosController } from './cursos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Curso, Profesor])], // 👈 importa ambas
  providers: [CursosService],
  controllers: [CursosController],
  exports: [TypeOrmModule],
})
export class CursosModule {}
