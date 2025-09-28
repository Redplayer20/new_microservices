import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from 'src/enum/roles.enum';  // Adjust the import as per your structure
import { PERMISSIONS_KEY } from './permissions.decorator';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Retrieve required permissions from the route metadata
    const requiredPermissions = this.reflector.getAllAndOverride<Role[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true; // No permissions required, allow access
    }

    // Get the request object and user from it
    const request = context.switchToHttp().getRequest();
    const user = request['user'];

    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    else if (!user.roles){
        throw new UnauthorizedException('User role not found');
    }

    console.log('User roles:', user.roles);  

    
    return requiredPermissions.some((role) => user.roles.includes(role));
  }
}
