import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrdenDto } from './dto/create-ordene.dto';
import { Orden, OrdenEstado } from './entities/ordene.entity';
import { Mesa, MesaEstado } from '../mesas/entities/mesa.entity';
import { Empleado } from '../empleados/entities/empleado.entity';
import { MenuItem } from '../menu/entities/menu-item.entity';
import { DetalleOrden } from './entities/detalle-orden.entity';
import { UpdateOrdenEstadoDto } from './dto/update-orden-estado.dto';

@Injectable()
export class OrdenesService {
  constructor(
    @InjectRepository(Orden)
    private readonly ordenRepository: Repository<Orden>,
    @InjectRepository(Mesa)
    private readonly mesaRepository: Repository<Mesa>,
    @InjectRepository(Empleado)
    private readonly empleadoRepository: Repository<Empleado>,
    @InjectRepository(MenuItem)
    private readonly menuItemRepository: Repository<MenuItem>,
  ) {}

async updateStatus(id: string, updateOrdenEstadoDto: UpdateOrdenEstadoDto) {
    const orden = await this.ordenRepository.findOne({
        where: { id },
        relations: ['mesa'], // Cargamos la mesa para poder actualizarla
    });

    if (!orden) {
        throw new NotFoundException(`Orden con ID '${id}' no encontrada.`);
    }

    // Actualizamos el estado de la orden
    orden.estado = updateOrdenEstadoDto.estado;

    // Regla de negocio: si la orden se marca como pagada, la mesa se libera.
    if (orden.estado === OrdenEstado.PAGADA) {
        const mesa = orden.mesa;
        mesa.estado = MesaEstado.LIBRE;
        await this.mesaRepository.save(mesa);
    }

    return this.ordenRepository.save(orden);
}
  async create(createOrdenDto: CreateOrdenDto) {
    // 1. Validar que la mesa existe y está libre
    const mesa = await this.mesaRepository.findOneBy({ id: createOrdenDto.mesaId });
    if (!mesa) {
      throw new NotFoundException(`Mesa con ID '${createOrdenDto.mesaId}' no encontrada.`);
    }
    if (mesa.estado === MesaEstado.OCUPADA) {
      throw new BadRequestException(`La mesa #${mesa.numeroDeMesa} ya está ocupada.`);
    }

    // 2. Validar que el empleado existe
    const empleado = await this.empleadoRepository.findOneBy({ id: createOrdenDto.empleadoId });
    if (!empleado) {
      throw new NotFoundException(`Empleado con ID '${createOrdenDto.empleadoId}' no encontrado.`);
    }
    
    // 3. Procesar los detalles de la orden y calcular el total
    let totalOrden = 0;
    const detallesOrden: DetalleOrden[] = [];

    for (const detalleDto of createOrdenDto.detalles) {
      const menuItem = await this.menuItemRepository.findOneBy({ id: detalleDto.menuItemId });
      if (!menuItem) {
        throw new NotFoundException(`Elemento del menú con ID '${detalleDto.menuItemId}' no encontrado.`);
      }

      totalOrden += menuItem.precio * detalleDto.cantidad;

      const detalle = new DetalleOrden();
      detalle.menuItem = menuItem;
      detalle.cantidad = detalleDto.cantidad;
      detalle.precioUnitario = menuItem.precio;
      detallesOrden.push(detalle);
    }
    
    // 4. Crear la nueva orden
    const nuevaOrden = this.ordenRepository.create({
      mesa,
      empleado,
      total: totalOrden,
      detalles: detallesOrden,
    });

    // 5. Guardar la orden en la base de datos
    const ordenGuardada = await this.ordenRepository.save(nuevaOrden);

    // 6. Actualizar el estado de la mesa a 'Ocupada'
    mesa.estado = MesaEstado.OCUPADA;
    await this.mesaRepository.save(mesa);

    return ordenGuardada;
  }

  // --- MÉTODO NUEVO PARA LA VISTA DE COCINA ---
  findAllActive() {
    return this.ordenRepository.find({
      where: {
        estado: OrdenEstado.EN_PROCESO, // Solo trae las órdenes que están en proceso
      },
      order: {
        fechaHora: 'ASC', // Muestra las órdenes más antiguas primero
      },
      // Aseguramos que cargue toda la información relacionada que necesita el frontend
      relations: ['mesa', 'detalles', 'detalles.menuItem'],
    });
  }

  findAllServidas() {
  return this.ordenRepository.find({
    where: {
      estado: OrdenEstado.SERVIDA, // Solo trae las órdenes que están servidas
    },
    order: {
      fechaHora: 'ASC',
    },
    relations: ['mesa', 'empleado'], // Cargamos la mesa y el empleado
  });
}

  // Métodos que implementaremos en el futuro si es necesario
  findAll() {
    return this.ordenRepository.find({ relations: ['mesa', 'empleado', 'detalles', 'detalles.menuItem'] });
  }

  findOne(id: string) {
    return `This action returns a #${id} ordene`;
  }

  remove(id: string) {
    return `This action removes a #${id} ordene`;
  }
}