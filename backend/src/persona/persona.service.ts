import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from './persona.entity';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';

@Injectable()
export class PersonaService {
  constructor(
    @InjectRepository(Persona)
    private personaRepository: Repository<Persona>,
  ) {}

  // Crear una persona
  async create(createPersonaDto: CreatePersonaDto): Promise<Persona> {
    const persona = this.personaRepository.create(createPersonaDto);
    return await this.personaRepository.save(persona);
  }

  // Obtener todos los funcionarios
  async findAll(): Promise<Persona[]> {
    return await this.personaRepository.find();
  }

  // Obtener una persona por ID
  async findOne(id: number): Promise<Persona> {
    const persona = await this.personaRepository.findOne({ where: { id } });
    if (!persona) {
      throw new NotFoundException(`Funcionario con ID ${id} no encontrado`);
    }
    return persona;
  }

  // Alias get (misma lógica que findOne)
  async get(id: number): Promise<Persona> {
    const persona = await this.personaRepository.findOne({ where: { id } });
    if (!persona) {
      throw new NotFoundException(`Persona con ID ${id} no encontrada`);
    }
    return persona;
  }

  // Actualizar una persona
  async update(id: number, updatePersonaDto: UpdatePersonaDto): Promise<Persona> {
    const persona = await this.personaRepository.findOne({ where: { id } });
    if (!persona) {
      throw new NotFoundException(`Funcionario con ID ${id} no encontrado`);
    }
    Object.assign(persona, updatePersonaDto);
    return await this.personaRepository.save(persona);
  }

  // Eliminar una persona
  async remove(id: number): Promise<{ message: string }> {
    const persona = await this.personaRepository.findOne({ where: { id } });
    if (!persona) {
      throw new NotFoundException(`Funcionario con ID ${id} no encontrado`);
    }
    await this.personaRepository.remove(persona);
    return { message: `Funcionario con ID ${id} eliminado correctamente` };
  }

  // ✅ Contar total de funcionarios
 async count(): Promise<number> {
  console.log("🟢 Ejecutando count() en el backend");
  return await this.personaRepository.count();
}
}
