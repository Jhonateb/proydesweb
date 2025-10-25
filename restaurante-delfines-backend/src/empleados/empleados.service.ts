import { Injectable, NotFoundException, ConflictException } from '@nestjs/common'; // <-- 1. Importa ConflictException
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
    // --- LÓGICA AÑADIDA ---
    // 1. Verificar si el PIN ya está en uso
    const pinExistente = await this.empleadoRepository.findOneBy({ pin: createEmpleadoDto.pin });
    if (pinExistente) {
      // 2. Si existe, lanzar un error amigable
      throw new ConflictException(`El PIN '${createEmpleadoDto.pin}' ya está en uso por otro empleado.`);
    }
    // --- FIN DE LA LÓGICA AÑADIDA ---

    const nuevoEmpleado = this.empleadoRepository.create(createEmpleadoDto);
    return this.empleadoRepository.save(nuevoEmpleado);
  }

  findAll() {
    return this.empleadoRepository.find({ where: { isActive: true } });
  }

  async findOne(id: string) {
    const empleado = await this.empleadoRepository.findOneBy({ id, isActive: true });
    if (!empleado) {
      throw new NotFoundException(`Empleado con ID '${id}' no encontrado o está inactivo.`);
    }
    return empleado;
  }

  async update(id: string, updateEmpleadoDto: UpdateEmpleadoDto) {
    // También validamos el PIN al actualizar, si es que se envía uno nuevo
    if (updateEmpleadoDto.pin) {
        const pinExistente = await this.empleadoRepository.findOneBy({ pin: updateEmpleadoDto.pin });
        // Nos aseguramos de que el PIN encontrado no pertenezca al mismo empleado que estamos editando
        if (pinExistente && pinExistente.id !== id) {
            throw new ConflictException(`El PIN '${updateEmpleadoDto.pin}' ya está en uso por otro empleado.`);
        }
    }
    
    const empleado = await this.empleadoRepository.preload({
      id: id,
      ...updateEmpleadoDto,
    });
    if (!empleado) {
      throw new NotFoundException(`No se pudo encontrar el empleado con ID '${id}' para actualizar.`);
    }
    return this.empleadoRepository.save(empleado);
  }

  async remove(id: string) {
    const empleado = await this.findOne(id);
    empleado.isActive = false;
    await this.empleadoRepository.save(empleado);
    return { message: `Empleado con ID '${id}' ha sido desactivado.` };
  }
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