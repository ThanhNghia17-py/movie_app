import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Phim } from '@prisma/client';
import { CreatePhimDto } from './dto/create-phim.dto';
import { UpdatePhimDto } from './dto/update-phim.dto';

@Injectable()
export class PhimService {
    constructor(private prisma: PrismaService) {

        if (process.env.NODE_ENV !== 'production') {
        console.log(
        '🔍 DATABASE_URL in PhimService:',
        process.env.DATABASE_URL ?? '❌ not set',
        );
        }
    }

        /* console.log('🔍 DATABASE_URL in PhimService:', process.env.DATABASE_URL || undefined);
    } */
        async create(data: CreatePhimDto): Promise<Phim> {
            return this.prisma.phim.create({ data });
        }
        async findAll(): Promise<Phim[]> {
            return this.prisma.phim.findMany({
                include: {
                    banners: true, 
                    lichChieus: { 
                        include: { 
                            maRap: true
                        },
                    }
            }});
        }
        async findOne(maPhim: number): Promise<Phim | null> {
            return this.prisma.phim.findUnique({ 
                where: { maPhim: maPhim }, 
                include: {
                    banners: true, 
                    lichChieus: { 
                        include: { maRap: true }
                    },
                }
            });
        }
        async update (maPhim: number, data: UpdatePhimDto): Promise<Phim> {
            return this.prisma.phim.update({ 
                where: { maPhim: maPhim }, 
                data,
            });
        }
        async remove(maPhim: number): Promise<Phim> {
            return this.prisma.phim.delete({ 
                where: { maPhim: maPhim } });
        }
}

