import { Module } from '@nestjs/common';
import { OrdenesService } from './ordenes.service';
import { OrdenesController } from './ordenes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orden } from './entities/ordene.entity';
import { DetalleOrden } from './entities/detalle-orden.entity';
import { Mesa } from '../mesas/entities/mesa.entity';
import { Empleado } from '../empleados/entities/empleado.entity';
import { MenuItem } from '../menu/entities/menu-item.entity';

@Module({
  // Le decimos a este módulo que necesita acceso a estas 5 tablas
  imports: [TypeOrmModule.forFeature([Orden, DetalleOrden, Mesa, Empleado, MenuItem])],
  controllers: [OrdenesController],
  providers: [OrdenesService],
})
export class OrdenesModule {}