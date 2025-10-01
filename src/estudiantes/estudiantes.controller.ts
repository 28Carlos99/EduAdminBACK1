import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { Estudiante } from '../entities/estudiante.entity';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(private readonly service: EstudiantesService) {}

  @Get()
  getAll(): Promise<Estudiante[]> {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data: Partial<Estudiante>) {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Estudiante>) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
