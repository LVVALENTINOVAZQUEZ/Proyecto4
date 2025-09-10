import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginUserDto } from "./dto/login-user.dto";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}
   @Post('signin')

    signIn(@Body() Credential: LoginUserDto){
   const { email, password } = Credential
   return this.authService.signIn(email, password)    
}
}