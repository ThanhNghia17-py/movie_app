import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CumRap, Prisma } from '@prisma/client';

@Injectable()
export class CumRapService {

    constructor(private readonly prisma: PrismaService) {}

        async create(data: Prisma.CumRapCreateInput): Promise<CumRap> {
            return this.prisma.cumRap.create({ data });
        }
        async findAll(): Promise<CumRap[]> {
            return this.prisma.cumRap.findMany();
        }

        async findOne(maCumRap: number): Promise<CumRap | null> {
            return this.prisma.cumRap.findUnique({ where: { maCumRap } });
        }

        async update(maCumRap: number, data: Prisma.CumRapUpdateInput): Promise<CumRap> {
            return this.prisma.cumRap.update({
                where: { maCumRap },
                data,
            });
        }

        async remove(maCumRap: number): Promise<CumRap> {
            return this.prisma.cumRap.delete({ where: { maCumRap } });
        }


}
