import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ResponseObj } from 'src/dto/response.dto';
import { User } from 'src/entity/users.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: typeof User,
        private jwtService: JwtService
    ){}

    async validate_user(msg): Promise<ResponseObj> {
        const findUser=this.userRepository.findOne({where: {name:msg.name}})
        if(!findUser){
            return {
                status: HttpStatus.UNAUTHORIZED,
                response: {msg: 'User not found'}
            };
        }
        if(msg.password == (await findUser).password){
            const payload= {
                userId: (await findUser).id,
                name: (await findUser).name,
                roles: (await findUser).roles
            };
            const response= {
                access_token: this.jwtService.sign(payload)
            };
            return {status:HttpStatus.OK, response};
        }

        return {
            status: HttpStatus.UNAUTHORIZED,
            response: { msg: 'User is not Authorized'}
        }
    }

    async validateToken(token):Promise<ResponseObj>{
        try {
            const decoded= await this.jwtService.verify(token);
            if(decoded){
                return{
                    status: HttpStatus.OK,
                    response:{
                        userId:decoded.userId,
                        name:decoded.name,
                        roles:decoded.roles,
                    },
                };
            }
            else{
                return {
                    status: HttpStatus.UNAUTHORIZED,
                    response: {msg: 'User is Unauthorized'},
                };
            }
        }catch(err){
            return {
                status:HttpStatus.UNAUTHORIZED,
                response: {msg: 'User is Unauthorized'},
            }
        }
    }
}
