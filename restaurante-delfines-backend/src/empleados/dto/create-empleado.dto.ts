import { IsString, IsNotEmpty, IsEnum, MinLength, MaxLength } from 'class-validator';
import { EmpleadoRol } from '../entities/empleado.entity';

export class CreateEmpleadoDto {
  @IsString({ message: 'El nombre completo debe ser un texto.' })
  @IsNotEmpty({ message: 'El nombre completo no puede estar vacío.' })
  nombreCompleto: string;

  @IsEnum(EmpleadoRol, { message: 'El rol no es válido.' })
  @IsNotEmpty({ message: 'El rol no puede estar vacío.' })
  rol: EmpleadoRol;
  
  @IsString()
  @IsNotEmpty({ message: 'El PIN no puede estar vacío.' })
  @MinLength(4, { message: 'El PIN debe tener entre 4 y 6 dígitos.' })
  @MaxLength(6, { message: 'El PIN debe tener entre 4 y 6 dígitos.' })
  pin: string;
}