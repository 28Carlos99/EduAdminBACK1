import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { ProfesoresService } from './profesores.service';
import { Profesor } from '../entities/profesor.entity';
import { CreateProfesorDto } from './dto/create-profesor.dto';
import { UpdateProfesorDto } from './dto/update-profesor.dto';

@Controller('profesores')
export class ProfesoresController {
  constructor(private readonly profesoresService: ProfesoresService) {}

  @Get()
  findAll(): Promise<Profesor[]> {
    return this.profesoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Profesor> {
    return this.profesoresService.findOne(+id);
  }

  @Post()
  create(@Body() data: CreateProfesorDto): Promise<Profesor> {
    return this.profesoresService.create(data);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateProfesorDto): Promise<Profesor> {
    return this.profesoresService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profesoresService.remove(+id);
  }
}
