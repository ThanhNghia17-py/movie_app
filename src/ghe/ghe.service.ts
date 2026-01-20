import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Ghe, Prisma } from '@prisma/client';

@Injectable()
export class GheService {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: Prisma.GheCreateInput): Promise<Ghe> {
        return this.prisma.ghe.create({ data });
    }
    async findAll(): Promise<Ghe[]> {
        return this.prisma.ghe.findMany();
    }

    async findOne(maGhe: number): Promise<Ghe | null> {
        return this.prisma.ghe.findUnique({ where: { maGhe } });
    }

    async update(maGhe: number, data: Prisma.GheUpdateInput): Promise<Ghe> {
        return this.prisma.ghe.update({
            where: { maGhe },
            data,
        });
    }

    async remove(maGhe: number): Promise<Ghe> {
        return this.prisma.ghe.delete({ where: { maGhe } });
    }   


}
