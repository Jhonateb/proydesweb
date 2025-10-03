import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Orden } from '../../ordenes/entities/ordene.entity';

export enum MesaEstado {
  LIBRE = 'Libre',
  OCUPADA = 'Ocupada',
}

@Entity('mesas')
export class Mesa {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', unique: true, nullable: false })
  numeroDeMesa: number;

  @Column({
    type: 'enum',
    enum: MesaEstado,
    default: MesaEstado.LIBRE,
  })
  estado: MesaEstado;

  // --- Relación ---
  // Una Mesa puede tener muchas Órdenes a lo largo del tiempo.
  @OneToMany(() => Orden, (orden) => orden.mesa)
  ordenes: Orden[];
}