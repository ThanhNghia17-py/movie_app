import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { HeThongRap, Prisma } from '@prisma/client';

@Injectable()
export class HeThongRapService {

    constructor(private readonly prisma: PrismaService) {}

        async create(data: Prisma.HeThongRapCreateInput): Promise<HeThongRap> {
            return this.prisma.heThongRap.create({ data });
        }
        async findAll(): Promise<HeThongRap[]> {
            return this.prisma.heThongRap.findMany();
        }

        async findOne(maHeThongRap: number): Promise<HeThongRap | null> {
            return this.prisma.heThongRap.findUnique({ where: { maHeThongRap } });
        }

        async update(maHeThongRap: number, data: Prisma.HeThongRapUpdateInput): Promise<HeThongRap> {
            return this.prisma.heThongRap.update({
                where: { maHeThongRap },
                data,
            });
        }

        async remove(maHeThongRap: number): Promise<HeThongRap> {
            return this.prisma.heThongRap.delete({ where: { maHeThongRap } });
        }
}