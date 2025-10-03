import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskOwnershipGuard } from './task.guard';

@Controller('task')
@UseGuards(AuthGuard)
export class TaskController {
    constructor(private taskService: TaskService) { }

    @Post()
    async create(@Body() createTaskDto: CreateTaskDto, @Req() req) {
        const user = req.user;
        return this.taskService.createTask({ title: createTaskDto.title, author: { connect: { id: user.sub } }, description: createTaskDto.description });
    }

    @Patch(':id')
    @HttpCode(HttpStatus.ACCEPTED)
    @UseGuards(TaskOwnershipGuard)
    async patch(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTaskDto: UpdateTaskDto
    ) {
        return this.taskService.updateTask({ where: { id }, data: { title: updateTaskDto.title, description: updateTaskDto.description } });
    }

    @Get(':id')
    @UseGuards(TaskOwnershipGuard)
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.task({ id });
    }

    @Delete(':id')
    @HttpCode(HttpStatus.OK)
    @UseGuards(TaskOwnershipGuard)
    async remove(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.deleteTask({ id });
    }
}