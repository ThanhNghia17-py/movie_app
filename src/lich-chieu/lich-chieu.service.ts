import { Injectable } from '@nestjs/common';
import { LichChieu, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LichChieuService {

    constructor(private readonly prisma: PrismaService) {}

        async create(data: Prisma.LichChieuCreateInput): Promise<LichChieu> {
            return this.prisma.lichChieu.create({ data });
        }
        async findAll(): Promise<LichChieu[]> {
            return this.prisma.lichChieu.findMany();
        }

        async findOne(maLichChieu: number): Promise<LichChieu | null> {
            return this.prisma.lichChieu.findUnique({ where: { maLichChieu } });
        }

        async update(maLichChieu: number, data: Prisma.LichChieuUpdateInput): Promise<LichChieu> {
            return this.prisma.lichChieu.update({
                where: { maLichChieu },
                data,
            });
        }

        async remove(maLichChieu: number): Promise<LichChieu> {
            return this.prisma.lichChieu.delete({ where: { maLichChieu } });
        }


}
