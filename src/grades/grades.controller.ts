import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { GradesService } from '../services/grades.service';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';

@Controller('grades')
export class GradesController {
  constructor(private readonly gradesService: GradesService) {}

  @Post()
  async create(@Body() dto: CreateGradeDto) {
    return this.gradesService.create(dto);
  }

  @Get()
  async findAll() {
    return this.gradesService.findAll(); // ya trae relaciones student + course
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.gradesService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateGradeDto) {
    return this.gradesService.update(+id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.gradesService.remove(+id);
    return { ok: true, message: `Calificación ${id} eliminada` };
  }
}
