import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { UserController } from './user/user.controller'
import { CatsService } from './cats/cats.service'
import { UserService } from './user/user.service'
import { CatsController } from './cats/cats.controller'

// @Global()
// 可以对一些公共的 module 定义为 global

@Module({
  // 用于组织不同的 module
  // module 可以简单的理解成 controller + provider
  imports: [],

  // controllers 和 providers 本质是不同类型的实例 
  // TODO 这个 CatsController 是官网的例子

  // 所有的 controller 需要这里手动注册一下
  controllers: [AppController, UserController, CatsController, ],
  // service 同理, 提供器会自己解析依赖关系
  providers: [AppService, UserService, CatsService, ],
})
export class AppModule {

  /// TODO 这里都是配置, 逻辑可以从 

  // DynamicModule
  // 动态模块可以实现类似插件的效果 
  // 简言之, 我们希望一个模块在不同的实例中有不同的表现
  // 如果用静态模块的思路解决, 那么就要定义多个相似的模块, 让维护变得臃肿


  // @Module() 装饰器中没有中间件的位置, 相应的, 使用模块类的 configure() 方法设置
  // 常见的中间件: helmet / cors / logger / 改写异常拦截 / 上报埋点
  /**
      export class AppModule implements NestModule {
        configure(consumer: MiddlewareConsumer) {
          consumer
            .apply(LoggerMiddleware)
            .forRoutes('cats')
        }
      }
   */
}
