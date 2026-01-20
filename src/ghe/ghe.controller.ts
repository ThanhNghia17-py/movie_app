import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { GheService } from './ghe.service';

@Controller('ghe')
export class GheController {
    constructor(private readonly gheService: GheService) {}

    @Post()
    create(@Body() body: any) {
        return this.gheService.create(body);
    }

    @Get()
    findAll() {
        return this.gheService.findAll();
    }

    @Get(':maGhe')
    findOne(@Param('maGhe') maGhe: number) {
        return this.gheService.findOne(maGhe);
    }

    @Put(':maGhe')
    update(@Param('maGhe') maGhe: number, @Body() body: any) {
        return this.gheService.update(maGhe, body);
    }

    @Delete(':maGhe')
    remove(@Param('maGhe') maGhe: number) {
        return this.gheService.remove(maGhe);
    }
}