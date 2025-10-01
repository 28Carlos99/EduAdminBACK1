import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profesor } from '../entities/profesor.entity';
import { CreateProfesorDto } from './dto/create-profesor.dto';
import { UpdateProfesorDto } from './dto/update-profesor.dto';

@Injectable()
export class ProfesoresService {
  constructor(
    @InjectRepository(Profesor)
    private readonly profesorRepository: Repository<Profesor>,
  ) {}

  findAll(): Promise<Profesor[]> {
    return this.profesorRepository.find();
  }

  findOne(id: number): Promise<Profesor | null> {
    return this.profesorRepository.findOne({ where: { id } });
  }

  create(dto: CreateProfesorDto): Promise<Profesor> {
    const profesor = this.profesorRepository.create(dto);
    return this.profesorRepository.save(profesor);
  }

  async update(id: number, dto: UpdateProfesorDto): Promise<Profesor> {
    await this.profesorRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.profesorRepository.delete(id);
  }
}
