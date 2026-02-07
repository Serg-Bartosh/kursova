import { Model } from 'mongoose';
import { Fundraiser, FundraiserDocument } from './fundraiser.schema';
import { CreateFundraiserDto } from './dto/create_fundraiser.dto';
export declare class FundraiserService {
    private fundraiserModel;
    constructor(fundraiserModel: Model<FundraiserDocument>);
    findAllFundraiser(): Promise<Fundraiser[]>;
    findById(id: string): Promise<Fundraiser>;
    findByUserId(id: string): Promise<Fundraiser[]>;
    updateFundraiser(id: string, dto: CreateFundraiserDto): Promise<Fundraiser>;
    createFundraiser(dto: CreateFundraiserDto): Promise<Fundraiser>;
}
