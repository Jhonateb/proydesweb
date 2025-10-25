import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { CreateInsumoDto } from './dto/create-insumo.dto';
import { UpdateInsumoDto } from './dto/update-insumo.dto';
import { AgregarStockDto } from './dto/agregar-stock.dto'; // <-- IMPORTA EL DTO

@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Post()
  create(@Body() createInsumoDto: CreateInsumoDto) {
    return this.inventarioService.create(createInsumoDto);
  }

  @Get()
  findAll() {
    return this.inventarioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inventarioService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInsumoDto: UpdateInsumoDto) {
    return this.inventarioService.update(id, updateInsumoDto);
  }
  @Patch('agregar-stock')
  agregarStock(@Body() agregarStockDto: AgregarStockDto) {
    return this.inventarioService.agregarStock(agregarStockDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inventarioService.remove(id);
  }
}