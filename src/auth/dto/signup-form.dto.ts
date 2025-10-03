import { IsEmail, IsNotEmpty, IsStrongPassword } from "class-validator";

export class SignUpFormDto {
    @IsEmail()
    email: string;
    @IsNotEmpty()
    @IsStrongPassword()
    password: string;
    @IsNotEmpty()
    name: string;
} 