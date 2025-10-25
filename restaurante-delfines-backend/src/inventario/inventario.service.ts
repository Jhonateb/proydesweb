import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInsumoDto } from './dto/create-insumo.dto';
import { UpdateInsumoDto } from './dto/update-insumo.dto';
import { Insumo } from './entities/insumo.entity';
import { AgregarStockDto } from './dto/agregar-stock.dto';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(Insumo)
    private readonly insumoRepository: Repository<Insumo>,
  ) {}

  async create(createInsumoDto: CreateInsumoDto) {
    // Verificamos si ya existe un insumo con el mismo nombre para evitar duplicados
    const insumoExistente = await this.insumoRepository.findOneBy({ nombre: createInsumoDto.nombre });
    if (insumoExistente) {
      throw new ConflictException(`Ya existe un insumo con el nombre '${createInsumoDto.nombre}'`);
    }
    const nuevoInsumo = this.insumoRepository.create(createInsumoDto);
    return this.insumoRepository.save(nuevoInsumo);
  }

  findAll() {
    // Devolvemos solo los insumos que están activos
    return this.insumoRepository.find({ where: { isActive: true } });
  }

  async findOne(id: string) {
    const insumo = await this.insumoRepository.findOneBy({ id, isActive: true });
    if (!insumo) {
      throw new NotFoundException(`Insumo con ID '${id}' no encontrado o está inactivo.`);
    }
    return insumo;
  }

  async update(id: string, updateInsumoDto: UpdateInsumoDto) {
    const insumo = await this.insumoRepository.preload({
      id,
      ...updateInsumoDto,
    });
    if (!insumo) {
      throw new NotFoundException(`No se pudo encontrar el insumo con ID '${id}' para actualizar.`);
    }
    return this.insumoRepository.save(insumo);
  }

  async remove(id: string) {
    const insumo = await this.findOne(id); // Reutilizamos findOne para verificar que existe
    insumo.isActive = false; // Borrado suave
    await this.insumoRepository.save(insumo);
    return { message: `El insumo con ID '${id}' ha sido desactivado.` };
  }
 // En: src/inventario/inventario.service.ts
// (Asegúrate de importar NotFoundException de @nestjs/common también)

async agregarStock(agregarStockDto: AgregarStockDto) {
  const { insumoId, cantidadComprada } = agregarStockDto;

  // 1. Encontrar el insumo
  //    (Usamos 'this.insumoRepository' en lugar de 'this.inventarioRepository')
  const insumo = await this.insumoRepository.findOneBy({ id: insumoId });
  if (!insumo) {
    throw new NotFoundException(`Insumo con ID '${insumoId}' no encontrado.`);
  }

  // 2. Sumar la cantidad
  insumo.cantidadEnStock = Number(insumo.cantidadEnStock) + Number(cantidadComprada);

  // 3. Guardar y devolver el insumo actualizado
  //    (Usamos 'this.insumoRepository' en lugar de 'this.inventarioRepository')
  return this.insumoRepository.save(insumo);
}
}