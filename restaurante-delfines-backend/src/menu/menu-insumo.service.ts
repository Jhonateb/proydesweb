import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuInsumo } from './entities/menu-insumo.entity';
import { MenuItem } from './entities/menu-item.entity';
import { Insumo } from '../inventario/entities/insumo.entity';

@Injectable()
export class MenuInsumoService {
  constructor(
    @InjectRepository(MenuInsumo)
    private readonly menuInsumoRepo: Repository<MenuInsumo>,

    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,

    @InjectRepository(Insumo)
    private readonly insumoRepo: Repository<Insumo>,
  ) {}

  async asignarInsumo(menuItemId: string, insumoId: string, cantidadUtilizada: number, unidad: string) {
    const menuItem = await this.menuItemRepo.findOne({ where: { id: menuItemId } });
    if (!menuItem) throw new NotFoundException('Platillo no encontrado.');

    const insumo = await this.insumoRepo.findOne({ where: { id: insumoId } });
    if (!insumo) throw new NotFoundException('Insumo no encontrado.');

    if (cantidadUtilizada <= 0) throw new BadRequestException('La cantidad utilizada debe ser mayor a 0.');

    const existente = await this.menuInsumoRepo.findOne({
      where: { menuItem: { id: menuItemId }, insumo: { id: insumoId } },
    });

    if (existente) throw new BadRequestException('Este insumo ya está asignado a este platillo.');

    const menuInsumo = this.menuInsumoRepo.create({
      menuItem,
      insumo,
      cantidadUtilizada,
      unidad,
    });

    return this.menuInsumoRepo.save(menuInsumo);
  }

  async obtenerInsumosDePlatillo(menuItemId: string) {
    return this.menuInsumoRepo.find({
      where: { menuItem: { id: menuItemId } },
      relations: ['insumo', 'menuItem'],
    });
  }

  async eliminarAsignacion(id: string) {
    const asignacion = await this.menuInsumoRepo.findOne({ where: { id } });
    if (!asignacion) throw new NotFoundException('Asignación no encontrada.');
    await this.menuInsumoRepo.delete(id);
    return { mensaje: 'Asignación eliminada correctamente.' };
  }

  async obtenerTodas() {
    return this.menuInsumoRepo.find({
      relations: ['insumo', 'menuItem'],
    });
  }
}
