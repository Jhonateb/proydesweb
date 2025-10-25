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

  // ✅ ACTUALIZAR ESTADO (usado por cocina y cajero)
  async updateStatus(id: string, updateOrdenEstadoDto: UpdateOrdenEstadoDto) {
    const orden = await this.ordenRepository.findOne({
      where: { id },
      relations: ['mesa'],
    });

    if (!orden) {
      throw new NotFoundException(`Orden con ID '${id}' no encontrada.`);
    }

    // 🔧 Normalizamos el texto recibido
    const estadoRecibido = updateOrdenEstadoDto.estado.trim().toLowerCase();
    let nuevoEstado: OrdenEstado;

    switch (estadoRecibido) {
      case 'en proceso':
      case 'en_proceso':
        nuevoEstado = OrdenEstado.EN_PROCESO;
        break;
      case 'servida':
        nuevoEstado = OrdenEstado.SERVIDA;
        break;
      case 'pagada':
        nuevoEstado = OrdenEstado.PAGADA;
        break;
      case 'cancelada':
        nuevoEstado = OrdenEstado.CANCELADA;
        break;
      default:
        throw new BadRequestException(`Estado '${updateOrdenEstadoDto.estado}' no es válido.`);
    }

    orden.estado = nuevoEstado;

    // Si la orden se marca como PAGADA, liberamos la mesa
    if (orden.estado === OrdenEstado.PAGADA) {
      const mesa = orden.mesa;
      mesa.estado = MesaEstado.LIBRE;
      await this.mesaRepository.save(mesa);
    }

    return this.ordenRepository.save(orden);
  }

  // ✅ CREAR NUEVA ORDEN
  async create(createOrdenDto: CreateOrdenDto) {
    const mesa = await this.mesaRepository.findOneBy({ id: createOrdenDto.mesaId });
    if (!mesa) throw new NotFoundException(`Mesa con ID '${createOrdenDto.mesaId}' no encontrada.`);
    if (mesa.estado === MesaEstado.OCUPADA)
      throw new BadRequestException(`La mesa #${mesa.numeroDeMesa} ya está ocupada.`);

    const empleado = await this.empleadoRepository.findOneBy({ id: createOrdenDto.empleadoId });
    if (!empleado) throw new NotFoundException(`Empleado con ID '${createOrdenDto.empleadoId}' no encontrado.`);

    let totalOrden = 0;
    const detallesOrden: DetalleOrden[] = [];

    for (const detalleDto of createOrdenDto.detalles) {
      const menuItem = await this.menuItemRepository.findOneBy({ id: detalleDto.menuItemId });
      if (!menuItem)
        throw new NotFoundException(`Elemento del menú con ID '${detalleDto.menuItemId}' no encontrado.`);
      totalOrden += menuItem.precio * detalleDto.cantidad;

      const detalle = new DetalleOrden();
      detalle.menuItem = menuItem;
      detalle.cantidad = detalleDto.cantidad;
      detalle.precioUnitario = menuItem.precio;
      detallesOrden.push(detalle);
    }

    const nuevaOrden = this.ordenRepository.create({
      mesa,
      empleado,
      total: totalOrden,
      detalles: detallesOrden,
      estado: OrdenEstado.EN_PROCESO,
    });

    const ordenGuardada = await this.ordenRepository.save(nuevaOrden);

    mesa.estado = MesaEstado.OCUPADA;
    await this.mesaRepository.save(mesa);

    return ordenGuardada;
  }

  // ✅ Órdenes activas (para cocina)
  findAllActive() {
    return this.ordenRepository.find({
      where: { estado: OrdenEstado.EN_PROCESO },
      order: { fechaHora: 'ASC' },
      relations: ['mesa', 'detalles', 'detalles.menuItem'],
    });
  }

  // ✅ Órdenes servidas (para cajero)
  findAllServidas() {
    return this.ordenRepository.find({
      where: { estado: OrdenEstado.SERVIDA },
      order: { fechaHora: 'ASC' },
      relations: ['mesa', 'empleado', 'detalles', 'detalles.menuItem'],
    });
  }

  // ✅ Todas las pendientes (para administrador)
  async findAllPendientes() {
    return this.ordenRepository.find({
      where: [
        { estado: OrdenEstado.EN_PROCESO },
        { estado: OrdenEstado.SERVIDA },
      ],
      relations: ['mesa', 'empleado', 'detalles', 'detalles.menuItem'],
      order: { fechaHora: 'ASC' },
    });
  }

  // ✅ Mostrar todas las órdenes (sin importar su estado)
async findAllForAdmin() {
  return this.ordenRepository.find({
    relations: ['mesa', 'empleado', 'detalles', 'detalles.menuItem'],
    order: { fechaHora: 'DESC' }, // de la más reciente a la más antigua
  });
}

}
