import { IsBoolean, IsNotEmpty } from "class-validator";

export class UpdateTaskDto {
    @IsNotEmpty()
    title: string;
    description?: string;
}