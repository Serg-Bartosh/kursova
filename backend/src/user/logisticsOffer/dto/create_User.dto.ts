import {
    IsString,
    IsEmail,
    IsOptional,
    IsNumber,
    MinLength,
    IsIn,
    Min
} from 'class-validator';

export class CreateUserDto {
    @IsString()
    @MinLength(3)
    username: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    age?: number;

    @IsString()
    district: string;

    @IsIn(['admin', 'volunteer', 'beneficiary'])
    role: 'admin' | 'volunteer' | 'beneficiary';
}
