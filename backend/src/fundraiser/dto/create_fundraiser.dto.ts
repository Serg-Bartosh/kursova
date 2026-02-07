import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, IsMongoId, IsArray, ArrayNotEmpty, IsDateString } from 'class-validator';

export class CreateFundraiserDto {
    @IsString()
    @IsNotEmpty({ message: 'Title is required' })
    title: string;

    @IsString()
    @IsNotEmpty({ message: 'Description is required' })
    description: string;

    @IsString()
    @IsMongoId({ message: 'creatorId must be a valid MongoDB ObjectId' })
    creatorId: string;

    @IsNumber()
    @Min(1, { message: 'goalAmount must be at least 1' })
    goalAmount: number;

    @IsOptional()
    @IsArray()
    @ArrayNotEmpty({ message: 'Tags array cannot be empty' })
    @IsString({ each: true, message: 'Each tag must be a string' })
    tags?: string[];

    @IsOptional()
    @IsDateString({}, { message: 'Deadline must be a valid ISO date string' })
    deadline?: Date;
}
