import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Insumo } from '../../inventario/entities/insumo.entity';
import { MenuItem } from './menu-item.entity';

@Entity('menu_insumo')
export class MenuInsumo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => MenuItem, menuItem => menuItem.insumos, { onDelete: 'CASCADE' })
  menuItem: MenuItem;

  @ManyToOne(() => Insumo, { onDelete: 'CASCADE' })
  insumo: Insumo;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cantidadUtilizada: number;

  @Column({ type: 'varchar', length: 50 })
  unidad: string;
}
