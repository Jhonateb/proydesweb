import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  IsPositive,
  IsOptional,
  IsUUID,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { UnidadDeMedida } from '../entities/insumo.entity';

export class CreateInsumoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del insumo es obligatorio.' })
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsNumber({}, { message: 'La cantidad en stock debe ser un número.' })
  @IsPositive({ message: 'La cantidad en stock debe ser un número positivo.' })
  @Type(() => Number)
  cantidadEnStock: number;

  @IsEnum(UnidadDeMedida, { message: 'La unidad de medida no es válida.' })
  @IsNotEmpty({ message: 'La unidad de medida es obligatoria.' })
  unidadDeMedida: UnidadDeMedida;

  @IsNumber({}, { message: 'El stock mínimo debe ser un número.' })
  @IsPositive({ message: 'El stock mínimo debe ser un número positivo.' })
  @Type(() => Number)
  stockMinimo: number;

  // 🔹 NUEVO: costo unitario
  @IsNumber({}, { message: 'El costo unitario debe ser un número.' })
  @IsPositive({ message: 'El costo unitario debe ser positivo.' })
  @IsOptional()
  @Type(() => Number)
  costoUnitario?: number;

  // 🔹 NUEVO: fecha de vencimiento (tipo date string ISO)
  @IsDateString({}, { message: 'La fecha de vencimiento debe tener formato válido (YYYY-MM-DD).' })
  @IsOptional()
  fechaVencimiento?: string;

  // 🔹 NUEVO: lote (opcional)
  @IsString()
  @IsOptional()
  lote?: string;

  // 🔹 NUEVO: relación con categoría
  @IsUUID('4', { message: 'El ID de la categoría debe ser un UUID válido.' })
  @IsOptional()
  categoriaId?: string;

  // 🔹 NUEVO: relación con proveedor
  @IsUUID('4', { message: 'El ID del proveedor debe ser un UUID válido.' })
  @IsOptional()
  proveedorId?: string;
}
  