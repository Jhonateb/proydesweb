import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { LoginDto } from './dto/login.dto';
import { Empleado } from './entities/empleado.entity';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepository: Repository<Empleado>,
  ) {}

  async create(createEmpleadoDto: CreateEmpleadoDto) {
    // Verificamos si el usuario ya existe (para evitar duplicados)
    const usuarioExistente = await this.empleadoRepository.findOne({
      where: { usuario: createEmpleadoDto.usuario },
    });

    if (usuarioExistente) {
      throw new ConflictException(
        `El usuario '${createEmpleadoDto.usuario}' ya está registrado.`,
      );
    }

    // Creamos el nuevo empleado
    const nuevoEmpleado = this.empleadoRepository.create(createEmpleadoDto);
    return this.empleadoRepository.save(nuevoEmpleado);
  }

  findAll() {
    // Solo empleados activos
    return this.empleadoRepository.find({ where: { isActive: true } });
  }

  async findOne(id: string) {
    const empleado = await this.empleadoRepository.findOne({
      where: { id, isActive: true },
    });

    if (!empleado) {
      throw new NotFoundException(
        `Empleado con ID '${id}' no encontrado o está inactivo.`,
      );
    }

    return empleado;
  }

  async update(id: string, updateEmpleadoDto: UpdateEmpleadoDto) {
    // Validar si el nuevo usuario ya existe en otro empleado
    if (updateEmpleadoDto.usuario) {
      const usuarioExistente = await this.empleadoRepository.findOne({
        where: { usuario: updateEmpleadoDto.usuario },
      });

      if (usuarioExistente && usuarioExistente.id !== id) {
        throw new ConflictException(
          `El usuario '${updateEmpleadoDto.usuario}' ya está en uso por otro empleado.`,
        );
      }
    }

    const empleado = await this.empleadoRepository.preload({
      id: id,
      ...updateEmpleadoDto,
    });

    if (!empleado) {
      throw new NotFoundException(
        `No se pudo encontrar el empleado con ID '${id}' para actualizar.`,
      );
    }

    return this.empleadoRepository.save(empleado);
  }

  async remove(id: string) {
    const empleado = await this.findOne(id);
    empleado.isActive = false;
    await this.empleadoRepository.save(empleado);
    return { message: `Empleado con ID '${id}' ha sido desactivado.` };
  }
<<<<<<< HEAD
  // ... (dentro de la clase EmpleadosService)

  async loginByPin(loginDto: LoginDto) {
    // Buscamos un empleado que tenga ese PIN y que esté activo
    const empleado = await this.empleadoRepository.findOneBy({ 
      pin: loginDto.pin, 
      isActive: true 
    });

    if (!empleado) {
      // Si no se encuentra, lanzamos un error de No Autorizado
      throw new NotFoundException(`PIN incorrecto o empleado inactivo.`);
    }

    // Si se encuentra, devolvemos los datos del empleado
    // (Omitimos el PIN por seguridad)
    const { pin, ...datosDelEmpleado } = empleado;
    return datosDelEmpleado;
  }

// ... (Aquí va el último '}' de la clase)
}
=======
}
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
