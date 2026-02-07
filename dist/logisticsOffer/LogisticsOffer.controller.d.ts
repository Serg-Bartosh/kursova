import { LogisticOfferService } from './LogisticsOffer.service';
import { LogisticOffer } from './LogisticsOffer.schema';
import { CreateLogisticOfferDto } from './dto/create_LogisticsOffer.dto';
export declare class LogisticOfferController {
    private readonly logisticOfferService;
    constructor(logisticOfferService: LogisticOfferService);
    getAllFundraiser(): Promise<LogisticOffer[] | null>;
    getById(id: string): Promise<LogisticOffer | null>;
    getByUserId(id: string): Promise<LogisticOffer[] | null>;
    updateFundraiser(id: string, updateLogisticOfferDto: CreateLogisticOfferDto): Promise<LogisticOffer>;
    create: any;
    createFundraiser(createLogisticOfferDto: CreateLogisticOfferDto): Promise<LogisticOffer>;
}
