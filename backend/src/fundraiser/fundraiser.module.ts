import { Module } from "@nestjs/common";
import { FundraiserController } from "./fundraiser.controller";
import { FundraiserService } from "./fundraiser.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Fundraiser, FundraiserSchema } from "./fundraiser.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Fundraiser.name, schema: FundraiserSchema }])
  ],
  controllers: [FundraiserController],
  providers: [FundraiserService],
})
export class FundraiserModule {

}