import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsEmail, IsString, MinLength, MaxLength, IsStrongPassword, Matches } from "class-validator"


export class LoginUserDto {
    
    @ApiProperty({ description: 'Correo electrónico del usuario', example: 'usuario@correo.com' })
    @IsNotEmpty()
        @IsEmail()
        email: string
         @ApiProperty({
        description: 'Contraseña (8-15 caracteres, con mayúsculas, minúsculas, números y símbolos)',
        example: 'Passw0rd!'
        })

    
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
}