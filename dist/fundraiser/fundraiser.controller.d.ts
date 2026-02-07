import { FundraiserService } from './fundraiser.service';
import { Fundraiser } from './fundraiser.schema';
import { CreateFundraiserDto } from './dto/create_fundraiser.dto';
export declare class FundraiserController {
    private readonly fundraiserService;
    constructor(fundraiserService: FundraiserService);
    getAllFundraiser(): Promise<Fundraiser[] | null>;
    getById(id: string): Promise<Fundraiser | null>;
    getByUserId(id: string): Promise<Fundraiser[] | null>;
    updateFundraiser(id: string, updateFundraiserDto: CreateFundraiserDto): Promise<Fundraiser>;
    createFundraiser(createFundraiserDto: CreateFundraiserDto): Promise<Fundraiser>;
}
