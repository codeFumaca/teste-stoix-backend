import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { UsersService } from './user.service';
import { Roles } from 'src/role/roles.decorator';
import { RolesGuard } from 'src/role/role.guard';
import { role } from 'generated/prisma';

@Controller('user')
@UseGuards(AuthGuard, RolesGuard)
export class UserController {
    constructor(private userService: UsersService) { }

    @Get()
    async findMe(@Req() req) {
        const user = req.user;
        return this.userService.user({ id: user.sub });
    }

    @Get('all')
    @Roles(role.ADMIN)
    async findAll() {
        return this.userService.users({});
    }
}