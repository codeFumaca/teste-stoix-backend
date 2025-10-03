
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma, role, user } from 'generated/prisma';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async user(
        userWhereUniqueInput: Prisma.userWhereUniqueInput,
    ): Promise<Omit<user, 'password'> | null> {
        const user = await this.prisma.user.findUnique({
            where: userWhereUniqueInput,
        });

        const { password, ...result } = user;

        return result;
    }

    async users(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.userWhereUniqueInput;
        where?: Prisma.userWhereInput;
        orderBy?: Prisma.userOrderByWithRelationInput;
    }): Promise<Omit<user, 'password'>[]> {
        const { skip, take, cursor, where, orderBy } = params;
        const users = await this.prisma.user.findMany({
            skip,
            take,
            cursor,
            where,
            orderBy,
        });
        return users.map(({ password, ...result }) => result);
    }

    async createUser(data: Prisma.userCreateInput): Promise<user> {
        return this.prisma.user.create({
            data,
        });
    }

    async updateUser(params: {
        where: Prisma.userWhereUniqueInput;
        data: Prisma.userUpdateInput;
    }): Promise<user> {
        const { where, data } = params;
        return this.prisma.user.update({
            data,
            where,
        });
    }

    async deleteUser(where: Prisma.userWhereUniqueInput): Promise<user> {
        return this.prisma.user.delete({
            where,
        });
    }

    async userWithRoles(
        userWhereUniqueInput: Prisma.userWhereUniqueInput,
    ): Promise<(user & { roles: role[] }) | null> {
        return this.prisma.user.findUnique({
            where: userWhereUniqueInput,
        });
    }

    async setAdmin(id: number): Promise<Omit<user, 'password'> | null> {
        return this.prisma.user.update({
            where: { id },
            data: { roles: { set: [role.ADMIN] } },
        });
    }
}
