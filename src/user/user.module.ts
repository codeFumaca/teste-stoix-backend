import { Module } from '@nestjs/common';
import { UsersService } from './user.service';
import { DatabaseModule } from 'src/database/database.module';
import { UserController } from './user.controller';

@Module({
    providers: [UsersService],
    exports: [UsersService],
    imports: [DatabaseModule],
    controllers: [UserController]
})
export class UserModule { }
