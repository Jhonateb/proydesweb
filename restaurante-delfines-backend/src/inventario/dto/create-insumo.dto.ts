import { IsString, IsNotEmpty, IsEnum, IsNumber, IsPositive, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { UnidadDeMedida } from '../entities/insumo.entity';

export class CreateInsumoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del insumo es obligatorio.' })
  nombre: string;

  @IsString()
  @IsOptional() // La descripción no es obligatoria
  descripcion?: string;

  @IsNumber({}, { message: 'La cantidad en stock debe ser un número.'})
  @IsPositive({ message: 'La cantidad en stock debe ser un número positivo.'})
  @Type(() => Number) // Transforma el valor de entrada a número
  cantidadEnStock: number;

  @IsEnum(UnidadDeMedida, { message: 'La unidad de medida no es válida.'})
  @IsNotEmpty({ message: 'La unidad de medida es obligatoria.'})
  unidadDeMedida: UnidadDeMedida;

  @IsNumber({}, { message: 'El stock mínimo debe ser un número.'})
  @IsPositive({ message: 'El stock mínimo debe ser un número positivo.'})
  @Type(() => Number)
  stockMinimo: number;
}