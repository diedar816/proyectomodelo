import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonaModule } from './persona/persona.module';  // Asegúrate de tener la ruta correcta
import { AppController } from './app.controller';  // 👈 Añadido
import { AppService } from './app.service';        // 👈 Añadido


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mariadb',         // Usamos MariaDB como base de datos
      host: 'localhost',       // Dirección de tu servidor de base de datos (localhost si estás trabajando localmente)
      port: 3306,             // Puerto por defecto de MariaDB
      username: 'root',       // Tu nombre de usuario de base de datos
      password: '',           // Aquí pon tu contraseña de base de datos (si la tienes) o déjalo vacío si no tiene
      database: 'personas',   // El nombre de la base de datos
      autoLoadEntities: true, // Esto le dice a TypeORM que cargue las entidades automáticamente
      synchronize: true,      // Solo en desarrollo, esto asegura que las tablas se sincronicen con las entidades
    }),
    PersonaModule,  // Asegúrate de que tu módulo de personas esté importado aquí
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

