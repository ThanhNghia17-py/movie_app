import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { HeThongRapService } from './he-thong-rap.service';

@Controller('he-thong-rap')
export class HeThongRapController {
    constructor(private readonly heThongRapService: HeThongRapService) {}

    @Post()
    create(@Body() body: any) {
        return this.heThongRapService.create(body);
    }

    @Get()
    findAll() {
        return this.heThongRapService.findAll();
    }

    @Get(':maHeThongRap')
    findOne(@Param('maHeThongRap') maHeThongRap: number) {
        return this.heThongRapService.findOne(maHeThongRap);
    }

    @Put(':maHeThongRap')
    update(@Param('maHeThongRap') maHeThongRap: number, @Body() body: any) {
        return this.heThongRapService.update(maHeThongRap, body);
    }

    @Delete(':maHeThongRap')
    remove(@Param('maHeThongRap') maHeThongRap: number) {
        return this.heThongRapService.remove(maHeThongRap);
    }
}