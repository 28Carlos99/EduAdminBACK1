import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Estudiante } from '../entities/estudiante.entity';

@Injectable()
export class EstudiantesService {
  constructor(
    @InjectRepository(Estudiante)
    private repo: Repository<Estudiante>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<Estudiante>) {
    const est = this.repo.create(data);
    return this.repo.save(est);
  }

  async update(id: number, data: Partial<Estudiante>) {
    const est = await this.repo.findOne({ where: { id } });
    if (!est) throw new NotFoundException(`Estudiante ${id} no encontrado`);
    Object.assign(est, data);
    return this.repo.save(est);
  }

  async remove(id: number) {
    const est = await this.repo.findOne({ where: { id } });
    if (!est) throw new NotFoundException(`Estudiante ${id} no encontrado`);
    return this.repo.remove(est);
  }
}
