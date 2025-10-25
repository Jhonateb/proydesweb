// En: src/inventario/dto/agregar-stock.dto.ts

import { IsInt, IsPositive, IsUUID } from 'class-validator';

export class AgregarStockDto {
  @IsUUID()
  insumoId: string;

  @IsInt()
  @IsPositive()
  cantidadComprada: number;
}