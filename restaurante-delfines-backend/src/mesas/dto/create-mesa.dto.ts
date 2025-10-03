import { IsInt, IsPositive, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMesaDto {
  @IsInt({ message: 'El número de mesa debe ser un número entero.' })
  @IsPositive({ message: 'El número de mesa debe ser un número positivo.' })
  @IsNotEmpty({ message: 'El número de mesa es obligatorio.' })
  @Type(() => Number)
  numeroDeMesa: number;
}