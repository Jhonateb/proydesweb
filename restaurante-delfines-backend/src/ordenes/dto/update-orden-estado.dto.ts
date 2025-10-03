import { IsEnum, IsNotEmpty } from 'class-validator';
import { OrdenEstado } from '../entities/ordene.entity';

export class UpdateOrdenEstadoDto {
  @IsEnum(OrdenEstado)
  @IsNotEmpty()
  estado: OrdenEstado;
}