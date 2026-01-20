import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { NguoiDungService } from './nguoi-dung.service';
import { NguoiDungController } from './nguoi-dung.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: 'MOVIE_API_SECRET',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  providers: [NguoiDungService],
  controllers: [NguoiDungController],
})
export class NguoiDungModule {}
