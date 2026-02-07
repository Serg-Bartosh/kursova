import { Module } from "@nestjs/common";
import { LogisticOfferController } from "./LogisticsOffer.controller";
import { LogisticOfferService } from "./LogisticsOffer.service";
import { MongooseModule } from "@nestjs/mongoose";
import { LogisticOffer, LogisticOfferSchema } from "./LogisticsOffer.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: LogisticOffer.name, schema: LogisticOfferSchema }])
  ],
  controllers: [LogisticOfferController],
  providers: [LogisticOfferService],
})
export class LogisticOfferModule {

}