import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import { MenuItem } from './entities/menu-item.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(MenuItem)
    private readonly menuItemRepository: Repository<MenuItem>,
  ) {}

  async create(createMenuItemDto: CreateMenuItemDto) {
    const itemExistente = await this.menuItemRepository.findOneBy({ nombre: createMenuItemDto.nombre });
    if (itemExistente) {
      throw new ConflictException(`El item del menú '${createMenuItemDto.nombre}' ya existe.`);
    }
    const nuevoItem = this.menuItemRepository.create(createMenuItemDto);
    return this.menuItemRepository.save(nuevoItem);
  }

  findAll() {
    return this.menuItemRepository.find({ where: { isActive: true }});
  }

  async findOne(id: string) {
    const menuItem = await this.menuItemRepository.findOneBy({ id, isActive: true });
    if (!menuItem) {
      throw new NotFoundException(`Item del menú con ID '${id}' no encontrado.`);
    }
    return menuItem;
  }

  async update(id: string, updateMenuItemDto: UpdateMenuItemDto) {
    const menuItem = await this.menuItemRepository.preload({ id, ...updateMenuItemDto });
    if (!menuItem) {
      throw new NotFoundException(`Item del menú con ID '${id}' no encontrado.`);
    }
    return this.menuItemRepository.save(menuItem);
  }

  async remove(id: string) {
    const menuItem = await this.findOne(id);
    menuItem.isActive = false; // Borrado suave
    await this.menuItemRepository.save(menuItem);
    return { message: `Item del menú '${menuItem.nombre}' desactivado.`};
  }
}