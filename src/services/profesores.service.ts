import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profesor } from '../entities/profesor.entity';
import { CreateProfesorDto } from '../profesores/dto/create-profesor.dto';
import { UpdateProfesorDto } from '../profesores/dto/update-profesor.dto';

@Injectable()
export class ProfesoresService {
  constructor(
    @InjectRepository(Profesor)
    private readonly profesorRepository: Repository<Profesor>,
  ) {}

  async findAll(): Promise<Profesor[]> {
    return this.profesorRepository.find();
  }

  async findOne(id: number): Promise<Profesor> {
    const prof = await this.profesorRepository.findOne({ where: { id } });
    if (!prof) throw new NotFoundException('Profesor no encontrado');
    return prof;
  }

  async create(data: CreateProfesorDto): Promise<Profesor> {
    const prof = this.profesorRepository.create(data);
    return this.profesorRepository.save(prof);
  }

  async update(id: number, data: UpdateProfesorDto): Promise<Profesor> {
    const prof = await this.findOne(id);
    Object.assign(prof, data);
    return this.profesorRepository.save(prof);
  }

  async remove(id: number): Promise<void> {
    await this.profesorRepository.delete(id);
  }
}
