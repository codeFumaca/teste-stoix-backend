import { Injectable } from '@nestjs/common';
import { Prisma, task } from 'generated/prisma';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class TaskService {
    constructor(private prisma: PrismaService) { }

    async task(
        taskWhereUniqueInput: Prisma.taskWhereUniqueInput,
    ): Promise<task | null> {
        return this.prisma.task.findUnique({
            where: taskWhereUniqueInput,
        });
    }

    async tasks(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.taskWhereUniqueInput;
        where?: Prisma.taskWhereInput;
        orderBy?: Prisma.taskOrderByWithRelationInput;
    }): Promise<task[]> {
        const { skip, take, cursor, where, orderBy } = params;
        return this.prisma.task.findMany({
            skip,
            take,
            cursor,
            where,
            orderBy,
        });
    }

    async createTask(data: Prisma.taskCreateInput): Promise<task> {
        return this.prisma.task.create({
            data,
        });
    }

    async updateTask(params: {
        where: Prisma.taskWhereUniqueInput;
        data: Prisma.taskUpdateInput;
    }): Promise<task> {
        const { data, where } = params;
        return this.prisma.task.update({
            data,
            where,
        });
    }

    async deleteTask(where: Prisma.taskWhereUniqueInput): Promise<task> {
        return this.prisma.task.delete({
            where,
        });
    }
}
