import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Estudiante } from '../entities/estudiante.entity';
import { CreateEstudianteDto } from '../estudiantes/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from '../estudiantes/dto/update-estudiante.dto';

@Injectable()
export class EstudiantesService {
  constructor(
    @InjectRepository(Estudiante)
    private readonly estudianteRepository: Repository<Estudiante>,
  ) {}

  async findAll(): Promise<Estudiante[]> {
    return this.estudianteRepository.find();
  }

async findOne(id: number): Promise<Estudiante | null> {
  return this.estudianteRepository.findOne({ where: { id } });
}

  async create(dto: CreateEstudianteDto): Promise<Estudiante> {
    const estudiante = this.estudianteRepository.create(dto);
    return this.estudianteRepository.save(estudiante);
  }

  async update(id: number, dto: UpdateEstudianteDto): Promise<Estudiante | null> {
    await this.estudianteRepository.update(id, dto);
    return this.findOne(id); // 🔹 reutilizamos el método
  }

  async remove(id: number): Promise<void> {
    await this.estudianteRepository.delete(id);
  }
}
