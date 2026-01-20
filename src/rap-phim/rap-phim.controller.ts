import { Controller, Get, Post, Body, Param, Delete, Put, Patch, Query } from '@nestjs/common';
import { RapPhimService } from './rap-phim.service';

@Controller('rap-phim')
export class RapPhimController {
    constructor(private readonly rapPhimService: RapPhimService) {}

    @Post()
    create(@Body() createRapPhimDto: any) {
        return this.rapPhimService.create(createRapPhimDto);
    }

    @Get()
    findAll() {
        return this.rapPhimService.findAll();
    }

    @Get(':maRap')
    findOne(@Param('maRap') maRap: number) {
        return this.rapPhimService.findOne(maRap);
    }

    @Put(':maRap')
    update(@Param('maRap') maRap: number, @Body() updateRapPhimDto: any) {
        return this.rapPhimService.update(maRap, updateRapPhimDto);
    }

    @Delete(':maRap')
    remove(@Param('maRap') maRap: number) {
        return this.rapPhimService.remove(maRap);
    }
}