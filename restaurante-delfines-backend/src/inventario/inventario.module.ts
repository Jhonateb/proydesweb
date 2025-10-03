import { Module } from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { InventarioController } from './inventario.controller';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- 1. IMPORTA TypeOrmModule
import { Insumo } from './entities/insumo.entity'; // <-- 2. IMPORTA la entidad Insumo

@Module({
  // --- 3. AÑADE ESTA LÍNEA AL ARRAY 'imports' ---
  imports: [TypeOrmModule.forFeature([Insumo])],
  controllers: [InventarioController],
  providers: [InventarioService],
})
export class InventarioModule {}