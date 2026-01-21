import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Body, Controller, Post, Get, Request, UseGuards } from '@nestjs/common';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { NguoiDungService } from './nguoi-dung.service';
import { Public } from 'src/common/decorators/public.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('NguoiDung', 'User Register', 'User Login')
@Controller('nguoi-dung')
export class NguoiDungController {
    constructor(private nguoiDungService: NguoiDungService) {}

    @Public()
    @Post('register')
    register(@Body() body: RegisterUserDto) {
        const result = this.nguoiDungService.register(body);
        return result;
    }

    @Public()
    @Post('login')
    async login(@Body() loginUserDto: LoginUserDto) {
        return this.nguoiDungService.login(loginUserDto);
    }

    @Get('get-info')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    getInfo(@Request() req: any) {
        return this.nguoiDungService.findOne(req.user.maTaiKhoan);
    }

}

/* import { GetInfoDto } from "./dto/get-info.dto";
import { Public } from "src/common/decorators/public.decorator";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";

@ApiTags('Auth', 'Comments', 'LikeRestaurant')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('register')
  register(@Body() body: RegisterDto) {
    const result = this.authService.register(body);

    return result;
  }

  @Public()
  @Post("login")
  login(@Body() loginDto: LoginDto) {
     return this.authService.login(loginDto)
  }

  @Get('get-info')
  @ApiBearerAuth()
  getInfo(@Request() req: any) {
    return this.authService.getInfo(req);
  }
} */

