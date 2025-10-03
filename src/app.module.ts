import { Module } from '@nestjs/common';
import { TaskModule } from './task/task.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [DatabaseModule, TaskModule, ConfigModule.forRoot(), AuthModule, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
