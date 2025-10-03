import { Controller, Post, Body, Get, Patch, Param } from '@nestjs/common';
import { OrdenesService } from './ordenes.service';
import { CreateOrdenDto } from './dto/create-ordene.dto';
import { UpdateOrdenEstadoDto } from './dto/update-orden-estado.dto';
@Controller('ordenes')
export class OrdenesController {
  constructor(private readonly ordenesService: OrdenesService) { }

  @Post()
  create(@Body() createOrdenDto: CreateOrdenDto) {
    // Por ahora, solo implementamos la creación.
    // Los otros métodos los dejaremos para después.
    return this.ordenesService.create(createOrdenDto);
  }
  @Get('activas')
  findAllActive() {
    return this.ordenesService.findAllActive();
  }

  @Patch(':id/estado')
  updateStatus(@Param('id') id: string, @Body() updateOrdenEstadoDto: UpdateOrdenEstadoDto) {
    return this.ordenesService.updateStatus(id, updateOrdenEstadoDto);
  }

  @Get('servidas')
findAllServidas() {
  return this.ordenesService.findAllServidas();
}
}

