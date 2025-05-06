import { Controller, Get, Query, Req, Res, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Controller('user')
export class UserController {

    // /user?name=123
    @Get()
    getIndex(@Req() request: Request): string {
        /**
         * 获取参数的方式
         *   1. query
         *   2. params
         *   3. body
         */
        const name = request.query['name'];
        return "hello, " + name;
        // return "hello, 123";
    }

    // /user/define?name=123
    @Get('define')
    getIndex2(@Query('name') name: string) {
        return "hello, define: " + name;
    }

    @Get('res')
    getIndex3(@Res() res:Response) {
        res.write('hello, response')
        res.status(HttpStatus.OK).send()
    }
}
