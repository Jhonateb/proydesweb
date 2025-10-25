import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

// Definimos las unidades de medida que aceptará el sistema
export enum UnidadDeMedida {
  UNIDADES = 'Unidades',
  LIBRAS = 'Libras',
  KILOGRAMOS = 'Kilogramos',
  GRAMOS = 'Gramos',
  LITROS = 'Litros',
  MILILITROS = 'Mililitros',
}

@Entity('insumos')
export class Insumo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  cantidadEnStock: number;

  @Column({
    type: 'enum',
    enum: UnidadDeMedida,
    nullable: false,
  })
  unidadDeMedida: UnidadDeMedida;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  stockMinimo: number;

  // 🔹 Nuevo: costo unitario del insumo
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  costoUnitario: number;

  // 🔹 Nuevo: fecha de vencimiento (opcional)
  @Column({ type: 'date', nullable: true })
  fechaVencimiento: Date;

  // 🔹 Nuevo: lote (opcional)
  @Column({ type: 'varchar', length: 50, nullable: true })
  lote: string;

  // 🔹 Nuevo: categoría (relación opcional)
  @Column({ type: 'uuid', nullable: true })
  categoriaId: string;

  // 🔹 Nuevo: proveedor (relación opcional)
  @Column({ type: 'uuid', nullable: true })
  proveedorId: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
  
  @Column({ type: 'varchar', length: 50, nullable: true })
categoria: string;

}
