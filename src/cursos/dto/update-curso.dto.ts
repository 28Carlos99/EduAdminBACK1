import { PartialType } from '@nestjs/mapped-types';
import { CreateCursoDto } from './create-curso.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateCursoDto extends PartialType(CreateCursoDto) {
  @IsOptional()
  @IsInt()
  profesorId?: number;
}
