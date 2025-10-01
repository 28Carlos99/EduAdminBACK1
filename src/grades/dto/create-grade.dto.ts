import { IsNotEmpty, IsNumber, Min, Max, IsString } from 'class-validator';

export class CreateGradeDto {
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @IsNumber()
  @Min(0)
  @Max(10)
  score: number;

  @IsString()
  @IsNotEmpty()
  term: string;

  @IsString()
  @IsNotEmpty()
  date: string;

  @IsString()
  observations?: string;
}
