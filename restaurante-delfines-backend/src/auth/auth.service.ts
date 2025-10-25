import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Empleado } from '../empleados/entities/empleado.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadosRepo: Repository<Empleado>,
    private readonly jwtService: JwtService,
  ) {}

  async validarUsuario(usuario: string, password: string) {
    const empleado = await this.empleadosRepo.findOne({ where: { usuario } });
    if (!empleado) throw new UnauthorizedException('Usuario no encontrado');

    const isMatch = await bcrypt.compare(password, empleado.password_hash);
    if (!isMatch) throw new UnauthorizedException('Contraseña incorrecta');

    return empleado;
  }

  async login(usuario: string, password: string) {
    const empleado = await this.validarUsuario(usuario, password);

    const payload = { sub: empleado.id, rol: empleado.rol, nombre: empleado.nombreCompleto };
    const token = await this.jwtService.signAsync(payload);

    return {
  access_token: token,
  id: empleado.id, // 👈 nuevo
  usuario: empleado.usuario,
  rol: empleado.rol,
  nombre: empleado.nombreCompleto,
};

  }

 async registrarEmpleado(data: {
  nombreCompleto: string;
  usuario: string;
  rol: string;
  password: string;
}) {
  // Encripta la contraseña recibida
  const hash = await bcrypt.hash(data.password, 10);

  // Crea el nuevo empleado con el hash en lugar del texto plano
  const nuevo = this.empleadosRepo.create({
    nombreCompleto: data.nombreCompleto,
    usuario: data.usuario,
    rol: data.rol,
    password_hash: hash, // este campo sí existe en la base de datos
  } as any);

  // Guardamos el empleado
  return this.empleadosRepo.save(nuevo);
}

}
