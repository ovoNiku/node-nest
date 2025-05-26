## docs

https://nest.nodejs.cn/

https://docs.nestjs.com/

使用前请先阅读文档!

## 安装

```bash
$ npm install
```

## 启动

```bash
# development
$ npm run start

# watch mode 监听模式  开发用这个模拟!!!
$ npm run start:dev

# production mode 生产模式
$ npm run start:prod
```

## Test

```bash
# unit tests 单元测试
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## code generate

生成 controller

`nest g controller [name]`

生成 service

`nest g service [name]`


其他需要考虑的东西 

validator / unittest 

nestjs 对 中间件又做了抽象分类

- 中间件
- 异常过滤器 
- guard
- 拦截器


可以自定义装饰器实现 entity 注入的调用方法

`async findOne(@User() user: UserEntity)`

## performance

https://medium.com/deno-the-complete-reference/nestjs-vs-go-performance-comparison-for-jwt-verify-and-mysql-query-510221e6dea8

https://medium.com/deno-the-complete-reference/nestjs-vs-springboot-performance-comparison-for-jwt-verify-and-mysql-query-731c6a3ce16

怎么被 go(gin) / java(spring) 吊着打

bun nestjs 性能提升一半

## 与 spring 的区别

https://codeeverywhere.medium.com/the-story-of-nest-js-beating-spring-boot-67ca292ab13d

直接在框架层面集成了很多需求, 比如 rxjs, 微服务, websocket, 支持动态注入

抽象出来很多传统框架没有的概念, 比如 guard

nodejs 内存效率利用高, 低内存场景表现更好
