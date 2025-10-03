import { IsString, IsNotEmpty, IsEnum, IsNumber, IsPositive, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { MenuItemTipo } from '../entities/menu-item.entity';

export class CreateMenuItemDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  precio: number;

  @IsEnum(MenuItemTipo)
  @IsNotEmpty()
  tipo: MenuItemTipo;
}