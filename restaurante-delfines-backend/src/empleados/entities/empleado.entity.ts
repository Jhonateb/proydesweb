import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// Definimos los roles que pueden existir en el sistema
export enum EmpleadoRol {
  ADMIN = 'Administrador',
  MESERO = 'Mesero',
  COCINERO = 'Cocinero',
  CAJERO = 'Cajero',
}

@Entity('empleados') // Esto le dice a TypeORM que esta clase es una tabla llamada 'empleados'
export class Empleado {
  @PrimaryGeneratedColumn('uuid') // Generará un ID único de tipo UUID
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nombreCompleto: string;

  @Column({
    type: 'enum',
    enum: EmpleadoRol,
    nullable: false,
  })
  rol: EmpleadoRol;

  @Column({ type: 'varchar', length: 6, unique: true, nullable: false })
  pin: string;

  @Column({ type: 'boolean', default: true }) // Para saber si el empleado está activo o no
  isActive: boolean;

  @CreateDateColumn() // Se llena automáticamente al crear
  createdAt: Date;
  
  @UpdateDateColumn() // Se actualiza automáticamente al modificar
  updatedAt: Date;

  // NOTA: Las relaciones con 'Orden' y 'Asistencia' las añadiremos más adelante
  // cuando creemos esos módulos, para no generar errores ahora.
}