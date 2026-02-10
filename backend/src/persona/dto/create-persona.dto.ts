// Importamos los decoradores de la librería class-validator para realizar validaciones en los datos
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

// Definimos el DTO para la creación de una persona
export class CreatePersonaDto {
  @IsString() // Validamos que sea una cadena de texto
  @IsNotEmpty() // Validamos que no esté vacío
  nombre: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsNotEmpty() // Validamos que no esté vacío
  telefono: string;

  @IsEmail() // Validamos que sea un correo electrónico válido
  @IsNotEmpty() // Validamos que no esté vacío
  correo: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsNotEmpty() // Validamos que no esté vacío
  cargo: string;

  @IsString() // Validamos que sea una cadena de texto
  @IsNotEmpty() // Validamos que no esté vacío
  ubicacion: string;
}
