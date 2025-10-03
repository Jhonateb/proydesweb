import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMesaDto } from './dto/create-mesa.dto';
import { UpdateMesaDto } from './dto/update-mesa.dto';
import { Mesa } from './entities/mesa.entity';

@Injectable()
export class MesasService {
  constructor(
    @InjectRepository(Mesa)
    private readonly mesaRepository: Repository<Mesa>,
  ) {}

  async create(createMesaDto: CreateMesaDto) {
    const mesaExistente = await this.mesaRepository.findOneBy({ numeroDeMesa: createMesaDto.numeroDeMesa });
    if (mesaExistente) {
      throw new ConflictException(`La mesa número ${createMesaDto.numeroDeMesa} ya existe.`);
    }
    const nuevaMesa = this.mesaRepository.create(createMesaDto);
    return this.mesaRepository.save(nuevaMesa);
  }

  findAll() {
    return this.mesaRepository.find({ order: { numeroDeMesa: 'ASC' } });
  }

  async findOne(id: string) {
    const mesa = await this.mesaRepository.findOneBy({ id });
    if (!mesa) {
      throw new NotFoundException(`Mesa con ID '${id}' no encontrada.`);
    }
    return mesa;
  }

  async update(id: string, updateMesaDto: UpdateMesaDto) {
    const mesa = await this.findOne(id); // Reutilizamos findOne para verificar que existe
    mesa.estado = updateMesaDto.estado;
    return this.mesaRepository.save(mesa);
  }

  async remove(id: string) {
    // Para las mesas, un borrado físico es aceptable ya que no suelen tener datos críticos asociados a largo plazo.
    const mesa = await this.findOne(id);
    await this.mesaRepository.remove(mesa);
    return { message: `Mesa #${mesa.numeroDeMesa} (ID: ${id}) eliminada correctamente.` };
  }
}