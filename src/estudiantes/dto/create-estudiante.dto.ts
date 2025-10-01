import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';

export class CreateEstudianteDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  enrollmentNumber: string;

  @IsString()
  department: string;

  @IsNumber()
  semester: number;

  @IsOptional() @IsString()
  phone?: string;

  @IsOptional() @IsString()
  address?: string;

  @IsOptional() @IsString()
  birthDate?: string;

  @IsOptional() @IsString()
  emergencyContact?: string;

  @IsOptional() @IsString()
  emergencyPhone?: string;
}
