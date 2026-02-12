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
    declare username: string;

    @IsEmail()
    declare email: string;

    @IsString()
    @MinLength(6)
    declare password: string;

    @IsOptional()
    @IsString()
    declare description?: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    declare age?: number;

    @IsString()
    declare district: string;

    @IsIn(['admin', 'volunteer', 'beneficiary'])
    declare role: 'admin' | 'volunteer' | 'beneficiary';
}
