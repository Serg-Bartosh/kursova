import { IsString, IsOptional, IsNotEmpty, IsMongoId, IsUrl, MinLength } from 'class-validator';

export class CreateActivityFeedDto {
    @IsString()
    @IsNotEmpty({ message: 'Title is required' })
    @MinLength(3, { message: 'Title must be at least 3 characters' })
    declare title: string;

    @IsString()
    @IsMongoId({ message: 'creatorId must be a valid Mongo ID' })
    declare creatorId: string;

    @IsString()
    @IsNotEmpty({ message: 'Description is required' })
    @MinLength(10, { message: 'Description must be at least 10 characters' })
    declare description: string;

    @IsOptional()
    @IsUrl({}, { message: 'photoUrl must be a valid URL' })
    declare photoUrl?: string;
}