import { Controller, Get, Redirect, Query } from '@nestjs/common';
import { AppService } from './app.service';

// 具有单一路由的基本控制器

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('docs')
  @Redirect('https://baidu.com', 302)
  getDocs(@Query('version') version) {
    if (version && version === '5') {
      return { url: 'https://nest.nodejs.cn/v5/' };
    }
  }

}
