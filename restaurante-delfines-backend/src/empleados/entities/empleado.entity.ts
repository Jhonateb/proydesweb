import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum EmpleadoRol {
  ADMIN = 'Administrador',
  MESERO = 'Mesero',
  COCINERO = 'Cocinero',
  CAJERO = 'Cajero',
}

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nombreCompleto: string;

  @Column({
    type: 'enum',
    enum: EmpleadoRol,
    nullable: false,
  })
  rol: EmpleadoRol;

  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  usuario: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  password_hash: string;

  @Column({
    type: 'varchar',
    length: 4, // O la longitud que vaya a tener tu PIN
    unique: true, // Recomiendo que sea único
    nullable: false,
  })
  pin: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
