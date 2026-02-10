// Importamos los decoradores necesarios desde TypeORM
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Esta clase representa la tabla "persona" en la base de datos
@Entity()
export class Persona {
  // ID autogenerado, es la clave primaria
  @PrimaryGeneratedColumn()
  id: number;

  // Nombre de la persona
  @Column()
  nombre: string;

  // Teléfono de la persona
  @Column()
  telefono: string;

  // Correo electrónico válido
  @Column()
  correo: string;

  // Cargo que tiene la persona en la empresa
  @Column()
  cargo: string;

  // Ubicación de la persona dentro de la organización
  @Column()
  ubicacion: string;
}
