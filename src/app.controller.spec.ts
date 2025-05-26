import { Test, TestingModule } from '@nestjs/testing'
import { AppController } from './app.controller'
import { AppService } from './app.service'

// 控制器的单元测试
// TODO 所有的 spec.ts 都是用于单元测试使用的
// 详细可以看 https://docs.nestjs.com/fundamentals/testing

describe('AppController', () => {
  // 这里目标是对 appController 做隔离测试
  let appController: AppController

  beforeEach(async () => {
    // 构造一个类似 AppModule 的入口, 将 controller 和 providers 配置进来
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile()

    // 从 app 中获取注入好的 appController 实例
    appController = app.get<AppController>(AppController)
  })

  // 构造测试 case
  describe('root', () => {
    // 测试场景
    it('should return "Hello World!"', () => {
      // 当调用 这个路由方法时应该返回匹配的内容
      expect(appController.getHello()).toBe('Hello World!')
    })
  })
})
