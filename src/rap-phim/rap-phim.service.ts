import { Injectable } from '@nestjs/common';
import { Prisma, RapPhim } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RapPhimService {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: Prisma.RapPhimCreateInput): Promise<RapPhim> {
        return this.prisma.rapPhim.create({ data });
    }
    async findAll(): Promise<RapPhim[]> {
        return this.prisma.rapPhim.findMany();
    }

    async findOne(maRap: number): Promise<RapPhim | null> {
        return this.prisma.rapPhim.findUnique({ where: { maRap } });
    }

    async update(maRap: number, data: Prisma.RapPhimUpdateInput): Promise<RapPhim> {
        return this.prisma.rapPhim.update({
            where: { maRap },
            data,
        });
    }

    async remove(maRap: number): Promise<RapPhim> {
        return this.prisma.rapPhim.delete({ where: { maRap } });
    }   

}
