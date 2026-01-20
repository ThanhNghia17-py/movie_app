import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { LichChieuService } from './lich-chieu.service';
import { Prisma } from '@prisma/client';

@Controller('lich-chieu')
export class LichChieuController {
    constructor(private readonly lichChieuService: LichChieuService) {}

    @Post()
    create(@Body() body: any) {
        return this.lichChieuService.create(body);
    }

    @Get()
    findAll() {
        return this.lichChieuService.findAll();
    }

    @Get(':maLichChieu')
    findOne(@Param('maLichChieu') maLichChieu: number) {
        return this.lichChieuService.findOne(maLichChieu);
    }

    @Put(':maLichChieu')
    update(@Param('maLichChieu') maLichChieu: number, @Body() body: any) {
        return this.lichChieuService.update(maLichChieu, body);
    }

    @Delete(':maLichChieu')
    remove(@Param('maLichChieu') maLichChieu: number) {
        return this.lichChieuService.remove(maLichChieu);
    }
}