import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { MenuInsumoService } from './menu-insumo.service';

@Controller('menu-insumo')
export class MenuInsumoController {
  constructor(private readonly menuInsumoService: MenuInsumoService) {}

  @Post()
  async asignarInsumo(
    @Body('menuItemId') menuItemId: string,
    @Body('insumoId') insumoId: string,
    @Body('cantidadUtilizada') cantidadUtilizada: number,
    @Body('unidad') unidad: string,
  ) {
    return this.menuInsumoService.asignarInsumo(menuItemId, insumoId, cantidadUtilizada, unidad);
  }

  @Get()
  async obtenerTodas() {
    return this.menuInsumoService.obtenerTodas();
  }

  @Get(':menuItemId')
  async obtenerInsumosDePlatillo(@Param('menuItemId') menuItemId: string) {
    return this.menuInsumoService.obtenerInsumosDePlatillo(menuItemId);
  }

  @Delete(':id')
  async eliminarAsignacion(@Param('id') id: string) {
    return this.menuInsumoService.eliminarAsignacion(id);
  }
}
