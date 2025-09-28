import { Injectable,Inject, HttpStatus, HttpException } from '@nestjs/common';
import { error } from 'console';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { ResponseObj } from 'src/dto/response.dto';
import { User } from 'src/entity/users.entity';
import { MailService } from '../mail/mail.service';
import { validateJoiSchema } from 'src/helper/common.helper';
import { createUserSchema, updateUserSchema } from 'src/dto/schemas/users.schema';
import { Logger } from 'winston';

@Injectable()
export class UsersService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: typeof User,
        private mailService: MailService,
        @Inject('winston') private logger:Logger,
    ){}

    async createUser(msg): Promise<ResponseObj> {

        const validatemsg= validateJoiSchema(createUserSchema,msg)
        if(validatemsg){
            return {
                status: HttpStatus.BAD_REQUEST,
                response: { validatemsg },
            }
        }
        this.logger.info('User creation is starting')
        const result = await this.userRepository.create(msg); 

        this.mailService.sendMailtoUser(
            msg.email,
            `Welcome to the Platform ${msg.name}`,
            `Hi ${msg.name} your account is now created on our Platform,
            Welcome to our App`
        )
        this.logger.info('Mail is now sent please check')
        this.logger.info('User is now created')


        return {
            status: HttpStatus.OK,
            response: {result},
        };
    }
    
    async findAllUsers(): Promise<ResponseObj> {
        const result= this.userRepository.findAll();

        let response=[] as any;
        this.logger.info('Find all users API was called')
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
        console.log(user)
        if(msg.id!=user){
            //this.logger.error(`User with id ${msg.id} not found`,{source: 'custom'})
            this.logger.error(`User with id ${msg.id} not found`)
        }

        const validatemsg= validateJoiSchema(updateUserSchema,msg)
        if(validatemsg){
            return {
                status: HttpStatus.BAD_REQUEST,
                response: { validatemsg },
            }
        }

        if(!user){
            throw new HttpException(
                {
                    status: HttpStatus.NOT_FOUND,
                    error: 'User with id ${msg.id} not found'
                },
                HttpStatus.NOT_FOUND,
            ),
            this.logger.error(`User with id ${msg.id} not found`)
        }
        //if(usermsg.id)
        (await user).update(msg)
        //this.logger.info(`User with id ${msg.id} is now updated`,{source: 'custom'})
        this.logger.info(`User with id ${msg.id} is now updated`)
        return {
            status: HttpStatus.OK,
            response: { user }
        }
    }
}
