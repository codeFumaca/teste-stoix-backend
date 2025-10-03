
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { role } from 'generated/prisma';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async signIn(
        email: string,
        pass: string,
    ): Promise<{ access_token: string }> {
        const user = await this.usersService.userWithRoles({ email });
        if (!user) {
            throw new UnauthorizedException('You are not registered');
        }

        const isMatch = await bcrypt.compare(pass, user.password);
        if (!isMatch) {
            throw new UnauthorizedException('You are not registered');
        }

        const roles = user.roles;
        const payload = {
            sub: user.id,
            username: user.email,
            roles: roles
        };
        return {
            access_token: await this.jwtService.signAsync(payload),
        };
    }

    async signUp(
        email: string,
        pass: string,
        name: string,
    ): Promise<{ access_token: string }> {
        const hash = await bcrypt.hash(pass, 10);

        const user = await this.usersService.createUser({
            email,
            name,
            password: hash
        });


        const payload = {
            sub: user.id,
            username: user.email,
            name: user.name,
            roles: user.roles
        };

        return {
            access_token: await this.jwtService.signAsync(payload),
        }
    }
}
