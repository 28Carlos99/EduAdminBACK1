import { IsString, IsOptional } from 'class-validator';

export class CreateProfesorDto {
  @IsString()
  name: string;

  @IsString()
  email: string;

  @IsString()
  department: string;

  @IsString()
  specialization: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  hireDate?: string;

  @IsOptional()
  @IsString()
  salary?: string;

  @IsOptional()
  @IsString()
  status?: string;
}
