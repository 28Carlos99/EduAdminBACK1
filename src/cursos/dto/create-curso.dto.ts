import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateCursoDto {
  @IsString()
  nombre: string;

  @IsString()
  codigo: string;

  @IsString()
  departamento: string;

  @IsInt()
  creditos: number;

  @IsInt()
  capacidad: number;

  @IsString()
  estado: string;

  @IsString()
  horario: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsInt()
  profesorId: number; // 🔑 se pasa el ID del profesor
}
