import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
    constructor(
        private authService: AuthService
    ){}

    @MessagePattern({role: 'auth', cmd: 'login'})
    login(msg:any){
        return this.authService.validate_user(msg)
    }

    @MessagePattern({role: 'auth', cmd: 'validate_token'})
    validateToken(msg:any){
        return this.authService.validateToken(msg)
    }
}
