import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { BannerService } from './banner.service';

@Controller('banner')
export class BannerController {
    constructor(private readonly bannerService: BannerService) {}

    @Post()
    create(@Body() Body: any) {
        return this.bannerService.create(Body);
    }

    @Get()
    findAll() {
        return this.bannerService.findAll();
    }

    @Get(':maBanner')
    findOne(@Param('maBanner') maBanner: number) {
        return this.bannerService.findOne(maBanner);
    }

    @Put(':maBanner')
    update(@Param('maBanner') maBanner: number, @Body() updateBannerDto: any) {
        return this.bannerService.update(maBanner, updateBannerDto);
    }

    @Delete(':maBanner')
    remove(@Param('maBanner') maBanner: number) {
        return this.bannerService.remove(maBanner);
    }
}