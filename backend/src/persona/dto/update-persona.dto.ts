// Importamos los decoradores de la librería class-validator para realizar validaciones en los datos
import { IsString, IsOptional, IsEmail } from 'class-validator';

// Definimos el DTO para la actualización de una persona
export class UpdatePersonaDto {
  @IsString() // Validamos que sea una cadena de texto
  @IsOptional() // Este campo es opcional en la actualización
  nombre?: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsOptional() // Este campo es opcional en la actualización
  telefono?: string;

  @IsEmail() // Validamos que sea un correo electrónico válido
  @IsOptional() // Este campo es opcional en la actualización
  correo?: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsOptional() // Este campo es opcional en la actualización
  cargo?: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsOptional() // Este campo es opcional en la actualización
  ubicacion?: string;
}
