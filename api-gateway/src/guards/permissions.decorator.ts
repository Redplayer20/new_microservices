import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/enum/roles.enum';

export const PERMISSIONS_KEY = 'permissions';
export const Permissions = (...permissions: Role[]) => SetMetadata(PERMISSIONS_KEY, permissions);
