import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(
        private userService: UsersService,
    ){}

    @MessagePattern({role: 'users', cmd: 'create'})
    createUser(msg:any){
        return this.userService.createUser(msg);
    }

    @MessagePattern({role: 'users', cmd: 'All'})
    findAllUsers(){
        return this.userService.findAllUsers()
    }

    @MessagePattern({role: 'users', cmd:'update'})
    updateUserInfo(msg:any){
        return this.userService.updateUserInfo(msg)
    }
}
