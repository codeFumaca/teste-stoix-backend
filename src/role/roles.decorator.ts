import { SetMetadata } from '@nestjs/common';
import { role } from 'generated/prisma';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: role[]) => SetMetadata(ROLES_KEY, roles);
