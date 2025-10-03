import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { Request } from 'express';
import { TaskService } from './task.service';

@Injectable()
export class TaskOwnershipGuard implements CanActivate {
    constructor(private taskService: TaskService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        const taskId = parseInt(request.params.id);

        if (!taskId) throw new NotFoundException('Task ID is required');

        const task = await this.taskService.task({ id: taskId });

        if (!task) throw new NotFoundException('Task not found');

        if (user.roles.includes('ADMIN')) return true;

        if (task.authorId !== user.sub) throw new ForbiddenException('You do not own this task');

        return true;
    }
}
