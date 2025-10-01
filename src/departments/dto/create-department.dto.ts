import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateDepartmentDto {
  @IsString()
  name: string;

  @IsString()
  head: string;

  @IsOptional()
  @IsInt()
  professors?: number;

  @IsOptional()
  @IsInt()
  students?: number;

  @IsOptional()
  @IsInt()
  courses?: number;

  @IsOptional()
  @IsString()
  status?: string;
}
