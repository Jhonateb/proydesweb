import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Mesa } from '../../mesas/entities/mesa.entity';
import { Empleado } from '../../empleados/entities/empleado.entity';
import { DetalleOrden } from './detalle-orden.entity';

export enum OrdenEstado {
  EN_PROCESO = 'En proceso',
  SERVIDA = 'Servida',
  PAGADA = 'Pagada',
  CANCELADA = 'Cancelada',
}


@Entity('ordenes')
export class Orden {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ type: 'timestamp' })
  fechaHora: Date;

  @Column({
    type: 'enum',
    enum: OrdenEstado,
    default: OrdenEstado.EN_PROCESO,
  })
  estado: OrdenEstado;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  total: number;
  
  // --- Relaciones ---
  @ManyToOne(() => Mesa, (mesa) => mesa.ordenes, { nullable: false, eager: true }) // eager: true carga la mesa automáticamente
  mesa: Mesa;

  @ManyToOne(() => Empleado, { nullable: false, eager: true }) // eager: true carga el empleado automáticamente
  empleado: Empleado;

  @OneToMany(() => DetalleOrden, (detalle) => detalle.orden, { cascade: true, eager: true }) // cascade: guarda/actualiza detalles junto con la orden
  detalles: DetalleOrden[];
}