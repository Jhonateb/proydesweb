import { Module } from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { EmpleadosController } from './empleados.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- 1. IMPORTA TypeOrmModule
import { Empleado } from './entities/empleado.entity'; // <-- 2. IMPORTA la entidad Empleado

@Module({
  // --- 3. AÑADE ESTA LÍNEA AL ARRAY 'imports' ---
  imports: [TypeOrmModule.forFeature([Empleado])],
  controllers: [EmpleadosController],
  providers: [EmpleadosService],
})
export class EmpleadosModule {}