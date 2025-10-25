import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuItem } from './entities/menu-item.entity';
import { MenuInsumo } from './entities/menu-insumo.entity';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { MenuInsumoService } from './menu-insumo.service';
import { MenuInsumoController } from './menu-insumo.controller';
import { Insumo } from '../inventario/entities/insumo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MenuItem, MenuInsumo, Insumo])],
  controllers: [MenuController, MenuInsumoController],
  providers: [MenuService, MenuInsumoService],
  exports: [TypeOrmModule],
})
export class MenuModule {}
