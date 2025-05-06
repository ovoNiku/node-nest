import { Body, Controller, Post, Get } from '@nestjs/common';
import { Cat } from 'src/cats/interfaces/cat.interface';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';

@Controller('cats')
export class CatsController {
    // 这里构造引入 private catsService
    // 但是不用直接关心如何 new
    // 这个就是 ioc
    // 所谓的提供器, 就是管理这些容器加载的东西
    constructor(private catsService: CatsService) {}
  
    @Post()
    async create(@Body() createCatDto: CreateCatDto) {
      this.catsService.create(createCatDto);
    }
  
    @Get()
    async findAll(): Promise<Cat[]> {
      return this.catsService.findAll();
    }
  }