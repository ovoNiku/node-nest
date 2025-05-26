import { Controller, Get, Redirect, Query } from '@nestjs/common'
import { AppService } from './app.service'

// 具有单一路由的基本控制器

@Controller()
export class AppController {
  // 注入的服务在构造函数中以参数的形式传递即可
  constructor(private readonly appService: AppService) {}

  // 根路径, 返回 appService 的 getHello 方法
  // 这个 appService注入得到
  @Get()
  getHello(): string {
    return this.appService.getHello()
  }


  // 这里演示了重定向, 当访问 /docs 时会重定向到baidu.com
  // 注释 19 行, 则会识别参数做返回
  @Get('docs')
  @Redirect('https://baidu.com', 302)
  getDocs(@Query('version') version) {
    if (version && version === '5') {
      return { url: 'https://nest.nodejs.cn/v5/' }
    }
  }
}
