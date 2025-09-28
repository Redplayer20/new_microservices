import { Body, Controller, Inject, Post, Get, Patch, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/guards/auth.guard';
import { PermissionGuard } from 'src/guards/permission.guard';
import { Role } from 'src/enum/roles.enum';
import { Permissions } from 'src/guards/permissions.decorator';

@Controller('users')
export class UsersController {
    constructor(
        private userService: UsersService,
    ){}

    @UseGuards(AuthGuard,PermissionGuard)
    @Permissions(Role.ADMIN)
    @Post('create')
    async createUser(@Body() body){
        const result= await this.userService.createUser({...body})
        return result;
    };

    @UseGuards(AuthGuard,PermissionGuard)
    @Permissions(Role.ADMIN,Role.PREMIUM_USER)
    @Get('All')
    async findAllUsers(){
        const result= await this.userService.findAllUsers({})
        return result;
    }
    
    @Patch('update')
    async updateUserInfo(@Body() body){
        const result= await this.userService.updateUserInfo({...body})
    }
}
