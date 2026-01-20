import { IsNumber, IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength } from 'class-validator'

export class CreatePhimDto {
    
    @IsNotEmpty()
    @IsString()
    tenPhim: string;
    
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    trailer: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    hinhAnh: string;
    
    
    @IsOptional()
    ngayKhoiChieu: Date;
    
    @IsOptional()
    @IsNumber()
    danhGia: number;
    
    @IsOptional()
    @IsBoolean()
    hot: boolean;
    
    @IsOptional()
    @IsBoolean()
    dangChieu: boolean;
    
    @IsOptional()
    @IsBoolean()
    sapChieu: boolean;

}