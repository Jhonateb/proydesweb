import { IsString, IsNotEmpty, IsEnum, MinLength, MaxLength, IsOptional, IsBoolean } from 'class-validator';
import { EmpleadoRol } from '../entities/empleado.entity';

export class CreateEmpleadoDto {
  @IsString({ message: 'El nombre completo debe ser un texto.' })
  @IsNotEmpty({ message: 'El nombre completo no puede estar vacío.' })
  nombreCompleto: string;

  @IsEnum(EmpleadoRol, { message: 'El rol no es válido.' })
  @IsNotEmpty({ message: 'El rol no puede estar vacío.' })
  rol: EmpleadoRol;

  @IsString({ message: 'El nombre de usuario debe ser un texto.' })
  @IsNotEmpty({ message: 'El nombre de usuario no puede estar vacío.' })
  @MinLength(4, { message: 'El usuario debe tener al menos 4 caracteres.' })
  @MaxLength(50, { message: 'El usuario no puede tener más de 50 caracteres.' })
  usuario: string;

  @IsString({ message: 'La contraseña debe ser un texto.' })
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía.' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
  password_hash: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
