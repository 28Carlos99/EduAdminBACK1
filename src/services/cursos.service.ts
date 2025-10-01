import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Curso } from '../entities/curso.entity';
import { Profesor } from '../entities/profesor.entity';
import { CreateCursoDto } from '../cursos/dto/create-curso.dto';
import { UpdateCursoDto } from '../cursos/dto/update-curso.dto';

@Injectable()
export class CursosService {
  constructor(
    @InjectRepository(Curso)
    private readonly cursoRepo: Repository<Curso>,

    @InjectRepository(Profesor)
    private readonly profesorRepo: Repository<Profesor>,
  ) {}

  async create(dto: CreateCursoDto) {
    const profesor = await this.profesorRepo.findOne({ where: { id: dto.profesorId } });
    if (!profesor) {
      throw new BadRequestException('Profesor no encontrado');
    }

    const entity = this.cursoRepo.create({
      ...dto,
      profesor,
    });

    return this.cursoRepo.save(entity);
  }

  async findAll() {
    // 👇 Forzamos la carga de profesor
    return this.cursoRepo.find({
      relations: ['profesor'],
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: number) {
    const curso = await this.cursoRepo.findOne({
      where: { id },
      relations: ['profesor'], // 👈 aseguramos que venga con profesor
    });

    if (!curso) {
      throw new NotFoundException('Curso no encontrado');
    }
    return curso;
  }

  async update(id: number, dto: UpdateCursoDto) {
    const curso = await this.findOne(id);

    if (dto.profesorId) {
      const profesor = await this.profesorRepo.findOne({ where: { id: dto.profesorId } });
      if (!profesor) {
        throw new BadRequestException('Profesor no encontrado');
      }
      curso.profesor = profesor;
    }

    Object.assign(curso, { ...dto, profesorId: undefined });

    return this.cursoRepo.save(curso);
  }

  async remove(id: number) {
    const curso = await this.findOne(id);
    await this.cursoRepo.remove(curso);
    return { ok: true };
  }
}
