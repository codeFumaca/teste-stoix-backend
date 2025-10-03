import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInFormDto } from './dto/signin-form.dto';
import { SignUpFormDto } from './dto/signup-form.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @HttpCode(HttpStatus.CREATED)
    @Post('signup')
    async signUp(@Body() signUpDto: SignUpFormDto) {
        return await this.authService.signUp(signUpDto.email, signUpDto.password, signUpDto.name);
    }

    @HttpCode(HttpStatus.OK)
    @Post('login')
    async signIn(@Body() signInDto: SignInFormDto) {
        return this.authService.signIn(signInDto.email, signInDto.password);
    }

    // @UseGuards(AuthGuard)
    // @Roles(Role.User)
    // @Get('profile')
    // async getProfile(@Request() req) {
    //     return req.user;
    // }
}