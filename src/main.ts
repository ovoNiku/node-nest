import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { debug } from 'console'

async function bootstrap() {
  // 这里是程序入口, 从 AppModule 开始看逻辑
  console.log('http://127.0.0.1:3000/')
  const app = await NestFactory.create(AppModule)
  await app.listen(3000)
}
bootstrap()
