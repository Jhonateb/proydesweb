import { IsArray, IsNotEmpty, IsUUID, ValidateNested, IsInt, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

// Esta pequeña clase valida cada item dentro de la orden
class DetalleOrdenDto {
  @IsUUID()
  @IsNotEmpty()
  menuItemId: string;

  @IsInt()
  @IsPositive()
  cantidad: number;
}

export class CreateOrdenDto {
  @IsUUID()
  @IsNotEmpty({ message: 'El ID de la mesa es obligatorio.'})
  mesaId: string;

  @IsUUID()
  @IsNotEmpty({ message: 'El ID del empleado es obligatorio.'})
  empleadoId: string;

  @IsArray()
  @ValidateNested({ each: true }) // Valida cada objeto del array usando la clase de arriba
  @Type(() => DetalleOrdenDto)
  detalles: DetalleOrdenDto[];
}