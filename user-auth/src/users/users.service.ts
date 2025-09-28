import { Injectable,Inject, HttpStatus, HttpException } from '@nestjs/common';
import { error } from 'console';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { ResponseObj } from 'src/dto/response.dto';
import { User } from 'src/entity/users.entity';

@Injectable()
export class UsersService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: typeof User,
    ){}

    async createUser(msg): Promise<ResponseObj> {
        const result = this.userRepository.create(msg);

        return {
            status: HttpStatus.OK,
            response: {result},
        };
    }
    
    async findAllUsers(): Promise<ResponseObj> {
        const result= this.userRepository.findAll();

        let response=[] as any;
        
        if(result){
            (await result).forEach((element) =>{
                const responseitem = new CreateUserDto();
                responseitem.id=element.id;
                responseitem.name=element.name;
                responseitem.email=element.email;
                responseitem.roles=element.roles;
                response.push(responseitem);

            })
        }
        return {
            status: HttpStatus.OK,
            response
        };
    }

    async updateUserInfo(msg): Promise<ResponseObj>{
        const user= this.userRepository.findByPk(msg.id)

        if(!user){
            throw new HttpException(
                {
                    status: HttpStatus.NOT_FOUND,
                    error: 'User with id ${msg.id} not found'
                },
                HttpStatus.NOT_FOUND,
            );
        }
        (await user).update(msg)

        return {
            status: HttpStatus.OK,
            response: { user }
        }
    }
}
