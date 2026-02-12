import {
    IsString,
    IsNotEmpty,
    IsNumber,
    Min,
    IsMongoId,
    IsDateString
} from 'class-validator';

export class CreateLogisticOfferDto {
    @IsString()
    @IsNotEmpty()
    declare title: string;

    @IsString()
    @IsNotEmpty()
    declare description: string;

    @IsMongoId()
    declare creatorId: string;

    @IsString()
    @IsNotEmpty()
    declare car: string;

    @IsNumber()
    @Min(0)
    declare price: number;

    @IsString()
    @IsNotEmpty()
    declare district: string;

    @IsDateString()
    declare deadline: Date;
}
