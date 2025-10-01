import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { EstudiantesModule } from './estudiantes/estudiantes.module';
import { ProfesoresModule } from './profesores/profesores.module';
import { CursosModule } from './cursos/cursos.module';
import { DepartmentsModule } from './departments/departments.module'; // 👈
import { GradesModule } from './grades/grades.module';
import { PaymentsModule } from './payment/payments.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres1234.',
      database: 'educadminbd',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ SOLO en desarrollo
    }),
    UsersModule,
    EstudiantesModule,
    ProfesoresModule,
    CursosModule,
    DepartmentsModule, // 👈 ya disponible
    GradesModule,
    PaymentsModule,
  ],
})
export class AppModule {}
