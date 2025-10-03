import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsEmpty, IsNotEmpty, IsOptional, IsString, IsStrongPassword, Matches, MaxLength, MinLength } from "class-validator";


export class CreateUserDto {

    @ApiProperty({
        required: true,
        description: 'Nombre completo del usuario',
        example: 'Juan Pérez'
    })
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(80)
    name: string
    
     @ApiProperty({
        required: true,
        description: 'Mail del usuario',
        example: 'juanperez@gmail.com '
    })
    @IsNotEmpty()
    @IsEmail()
    email: string
    
    @ApiProperty({ description: 'Contraseña segura', example: 'Passw0rd!' })
    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(15)
    @IsStrongPassword({
        minUppercase: 1,
        minLowercase: 1,
        minNumbers: 1,
        
    })
    @Matches(/^[A-Za-z\d!@#$%^&*]+$/, {
        message: 'Solo se permiten los siguientes símbolos: !@#$%^&* (sin otros caracteres especiales) '
    })
    @Matches(/[!@#$%^&*]/, {
        message: 'Debe incluir al menos uno de los siguientes símbolos: !@#$%^&*'
    })
    password: string
    

    @ApiProperty({ description: 'Confirmación de la contraseña', example: 'Passw0rd!' })
    @IsNotEmpty()
    confirmPassword: string
    
    
    @ApiProperty({ description: 'Dirección del usuario', example: 'Av. Siempre Viva 742' })
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(80)
    address: string
    
    
    @ApiProperty({ description: 'Número de teléfono', example: 1122334455 })
    @IsNotEmpty()
    phone: number
    

    @ApiProperty({ description: 'País', example: 'Argentina' })
    @IsNotEmpty()
    @IsString()
    @MinLength(5)
    @MaxLength(20)
    country: string
    
    @ApiProperty({ description: 'Ciudad', example: 'Buenos Aires' })
    @IsNotEmpty()
    @IsString()
    @MinLength(5)
    @MaxLength(20)
    city: string
    
   @ApiPropertyOptional({ description: 'Indica si el usuario es administrador', example: false })
   @IsEmpty()
   isAdmin?: boolean;
}