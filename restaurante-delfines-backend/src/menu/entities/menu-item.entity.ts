import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn, 
  OneToMany 
} from 'typeorm';
import { MenuInsumo } from './menu-insumo.entity';

export enum MenuItemTipo {
  COMIDA = 'Comida',
  BEBIDA = 'Bebida',
}

@Entity('menu_items')
export class MenuItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: false })
  nombre: string;
  
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio: number;

  @Column({
    type: 'enum',
    enum: MenuItemTipo,
    nullable: false,
  })
  tipo: MenuItemTipo;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
  
  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => MenuInsumo, menuInsumo => menuInsumo.menuItem)
  insumos: MenuInsumo[];

  @Column({ type: 'varchar', length: 50, nullable: true })
categoria: string;

}
