import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// Definimos las unidades de medida que aceptará el sistema
export enum UnidadDeMedida {
  UNIDADES = 'Unidades',
  KILOGRAMOS = 'Kilogramos',
  GRAMOS = 'Gramos',
  LITROS = 'Litros',
  MILILITROS = 'Mililitros',
}

@Entity('insumos') // La tabla se llamará 'insumos'
export class Insumo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  nombre: string;
  
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  // Usamos 'decimal' para evitar problemas de precisión con las cantidades
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  cantidadEnStock: number;

  @Column({
    type: 'enum',
    enum: UnidadDeMedida,
    nullable: false,
  })
  unidadDeMedida: UnidadDeMedida;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false, default: 0 })
  stockMinimo: number;
  
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
  
  @UpdateDateColumn()
  updatedAt: Date;
}