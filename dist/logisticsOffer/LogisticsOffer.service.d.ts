import { Model } from 'mongoose';
import { LogisticOffer, LogisticOfferDocument } from './LogisticsOffer.schema';
import { CreateLogisticOfferDto } from './dto/create_LogisticsOffer.dto';
export declare class LogisticOfferService {
    private logisticOfferModel;
    constructor(logisticOfferModel: Model<LogisticOfferDocument>);
    findAllLogisticsOffer(): Promise<LogisticOffer[]>;
    findById(id: string): Promise<LogisticOffer>;
    findByUserId(id: string): Promise<LogisticOffer[]>;
    updateLogisticsOffer(id: string, dto: CreateLogisticOfferDto): Promise<LogisticOffer>;
    createLogisticsOffer(dto: CreateLogisticOfferDto): Promise<LogisticOffer>;
}
