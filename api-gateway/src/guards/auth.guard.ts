import { Injectable, CanActivate, ExecutionContext, HttpException, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { AuthService } from "src/api/auth/auth.service";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private authService: AuthService
    ){}

    public async canActivate(context: ExecutionContext): Promise<boolean> | never {
        const req: Request= context.switchToHttp().getRequest();
        const authorization: string = req.headers['authorization'];
        
        if(!authorization) {
            throw new UnauthorizedException('No authorization header');
        }
        const bearer: string [] = authorization.split(' ');

        if(!bearer || bearer.length <2) {
            throw new UnauthorizedException('Invalid Token Format');
        }

        const token: string = bearer[1];

        const response = await this.authService.validateToken(token);

        console.log('Token is',response);

        if(!response.response || response.status !== 200){
            throw new UnauthorizedException('Invalid Token');
        }

        if(!response.response || !response.response.userId){
            throw new UnauthorizedException('User Information not found');
        }

        req['user'] = {
            userId: response.response.userId,
            roles: response.response.roles,
        };
        return true;
    }
}