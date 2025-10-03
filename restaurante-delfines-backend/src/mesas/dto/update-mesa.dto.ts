import { IsEnum, IsNotEmpty } from 'class-validator';
import { MesaEstado } from '../entities/mesa.entity';

export class UpdateMesaDto {
  @IsEnum(MesaEstado, { message: 'El estado de la mesa no es válido.' })
  @IsNotEmpty({ message: 'El estado es obligatorio.' })
  estado: MesaEstado;
}