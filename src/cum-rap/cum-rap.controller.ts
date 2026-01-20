import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { CumRapService } from './cum-rap.service';
import { Prisma } from '@prisma/client';

@Controller('cum-rap')
export class CumRapController {
    constructor(private readonly cumRapService: CumRapService) {}

    @Post()
    create(@Body() body: any) {
        return this.cumRapService.create(body);
    }

    @Get()
    findAll() {
        return this.cumRapService.findAll();
    }
    @Get(':maCumRap')
    findOne(@Param('maCumRap') maCumRap: number) {
        return this.cumRapService.findOne(maCumRap);
    }

    @Put(':maCumRap')
    update(@Param('maCumRap') maCumRap: number, @Body() body: any) {
        return this.cumRapService.update(maCumRap, body);
    }

    @Delete(':maCumRap')
    remove(@Param('maCumRap') maCumRap: number) {
        return this.cumRapService.remove(maCumRap);
    }
}