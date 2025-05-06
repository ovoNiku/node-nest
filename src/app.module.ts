import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { CatsService } from './cats/cats.service';
import { UserService } from './user/user.service';
import { CatsController } from './cats/cats.controller';

@Module({
  imports: [],
  // emmm... 所有的 controller 需要这里注册一下
  controllers: [AppController, UserController, CatsController],
  providers: [AppService, CatsService, UserService],
})
export class AppModule {}
