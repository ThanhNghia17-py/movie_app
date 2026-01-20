import { ParseIntPipe } from '@nestjs/common';
import { IsInt, IsNotEmpty, IsPhoneNumber, IsString, MaxLength, MinLength, Matches } from 'class-validator'

export class RegisterUserDto {

    @MaxLength(200)
    @IsString()
    @IsNotEmpty()
    hoTen: string;

    @MaxLength(100)
    @MinLength(6)
    @IsString()
    @IsNotEmpty()
    email: string;
    
    
    @IsNotEmpty()
    @IsPhoneNumber('VN')
    @Matches(/^(0|\+84)[0-9]{9,10}$/, { message: 'Số điện thoại không hợp lệ' })
    soDt: string;
    
    
    @MaxLength(250)
    @IsString()
    @IsNotEmpty()
    matKhau: string;
    
    @MaxLength(50)
    @IsString()
    @IsNotEmpty()
    loaiNguoiDung: string;

}