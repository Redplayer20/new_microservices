import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ResponseDto } from 'src/dto/response.dto';

@Injectable()
export class AuthService {
    constructor(
        @Inject('AUTH_MICROSERVICE')
        private authMicroService: ClientProxy
    ){}

    async login(body):Promise<ResponseDto>{
        const result: ResponseDto= await firstValueFrom(
            this.authMicroService.send({role:'auth', cmd: 'login'},body)
        )
        return result;
    }

    async validateToken(token):Promise<ResponseDto>{
        const result: ResponseDto= await firstValueFrom(
            this.authMicroService.send({role:'auth', cmd: 'validate_token'},token)
        )
        return result;
    }
}
