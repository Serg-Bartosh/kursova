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
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsMongoId()
    creatorId: string;

    @IsString()
    @IsNotEmpty()
    car: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsString()
    @IsNotEmpty()
    district: string;

    @IsDateString()
    deadline: Date;
}
