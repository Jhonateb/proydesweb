import { Entity, Column, ManyToOne, PrimaryColumn, JoinColumn } from 'typeorm'; // <-- 1. Añadimos JoinColumn
import { Orden } from './ordene.entity';
import { MenuItem } from '../../menu/entities/menu-item.entity';

@Entity('detalles_orden')
export class DetalleOrden {
  @PrimaryColumn()
  ordenId: string;

  @PrimaryColumn()
  menuItemId: string;

  // --- SECCIÓN CORREGIDA ---
  @ManyToOne(() => Orden, orden => orden.detalles)
  @JoinColumn({ name: 'ordenId' }) // Le decimos que esta relación usa la columna 'ordenId'
  orden: Orden;
  
  @ManyToOne(() => MenuItem, { eager: true })
  @JoinColumn({ name: 'menuItemId' }) // Y esta, la columna 'menuItemId'
  menuItem: MenuItem;
  // --- FIN DE LA SECCIÓN ---
  
  @Column({ type: 'int' })
  cantidad: number;
  
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioUnitario: number;
}