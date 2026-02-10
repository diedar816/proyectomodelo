// Importamos el módulo de NestJS necesario para configurar el módulo
import { Module } from '@nestjs/common';

// Importamos el módulo de TypeORM para poder usar la base de datos
import { TypeOrmModule } from '@nestjs/typeorm';

// Importamos el servicio de Persona
import { PersonaService } from './persona.service';

// Importamos el controlador de Persona
import { PersonaController } from './persona.controller';

// Importamos la entidad Persona para que TypeORM pueda gestionarla
import { Persona } from './persona.entity';

// Definimos el módulo que gestionará todo lo relacionado con las personas
@Module({
  imports: [
    TypeOrmModule.forFeature([Persona]), // Registramos la entidad Persona en TypeORM para que podamos interactuar con ella
  ],
  controllers: [PersonaController], // Registramos el controlador de Persona para manejar las rutas HTTP
  providers: [PersonaService], // Registramos el servicio de Persona que contiene la lógica de negocio
})
export class PersonaModule {}
