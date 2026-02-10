import {
  Controller,Get,Post,Body,Patch,Param,Delete,HttpStatus,HttpException,
} from '@nestjs/common';
import { PersonaService } from './persona.service';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';

@Controller('persona')
export class PersonaController {
  constructor(private readonly personaService: PersonaService) {}

  @Post()
  async create(@Body() createPersonaDto: CreatePersonaDto) {
    try {
      return await this.personaService.create(createPersonaDto);
    } catch (error) {
      throw new HttpException('Error al crear funcionario', HttpStatus.BAD_REQUEST);
    }
  }

  @Get('getall')
  async findAll() {
    try {
      return await this.personaService.findAll();
    } catch (error) {
      throw new HttpException('Error al obtener funcionarios', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

 //Este debe estar antes de cualquier ruta dinámica
@Get('count')
  async count() {
   try {
     const total = await this.personaService.count();
      return { total };
   } catch (error) {
      throw new HttpException('Error al contar funcionarios', HttpStatus.INTERNAL_SERVER_ERROR);
   }
}

  // ✅ También van antes que ":id"
  @Get('find/:id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.personaService.findOne(+id);
    } catch (error) {
      throw new HttpException('Funcionario no encontrado', HttpStatus.NOT_FOUND);
    }
  }

  @Get('get/:id')
  async get(@Param('id') id: string) {
    try {
      return await this.personaService.get(+id);
    } catch (error) {
      throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
    }
  }

  // ❗ Esta debe ir al final porque captura cualquier parámetro
  @Get(':id')
  async findById(@Param('id') id: string) {
    try {
      return await this.personaService.findOne(+id);
    } catch (error) {
      throw new HttpException('Funcionario no encontrado', HttpStatus.NOT_FOUND);
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePersonaDto: UpdatePersonaDto) {
    try {
      return await this.personaService.update(+id, updatePersonaDto);
    } catch (error) {
      throw new HttpException('Error al actualizar funcionario', HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.personaService.remove(+id);
    } catch (error) {
      throw new HttpException('Error al eliminar funcionario', HttpStatus.BAD_REQUEST);
    }
  }
}
