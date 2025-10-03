import { IsEmail, IsNotEmpty } from "class-validator";

export class SignInFormDto {
    @IsEmail()
    email: string;
    @IsNotEmpty()
    password: string;
}