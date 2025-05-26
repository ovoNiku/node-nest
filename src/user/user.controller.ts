import { Controller, Get, Query, Req, Res, HttpStatus } from '@nestjs/common'
import { Request, Response } from 'express'

@Controller('user')
export class UserController {

    // TODO 这个路由展示了如何读取参数
    // 访问如下路径 /user?name=123
    @Get()
    getIndex(@Req() request: Request): string {
        /**
         * 获取参数的方式
         *   1. query
         *   2. params
         *   3. body
         */
        const name = request.query['name']
        return "hello, " + name
        // return "hello, 123"
    }

    // TODO 这个路由展示了如何讲参数直接注入到路由参数中
    // 访问如下路径 /user/define?name=123
    @Get('define')
    getIndex2(@Query('name') name: string) {
        return "hello, define: " + name
    }

    // TODO 这个路由演示了如何通过 response 直接改写返回
    @Get('res')
    getIndex3(@Res() res:Response) {
        res.write('hello, response')
        res.status(HttpStatus.OK).send()
    }
}
