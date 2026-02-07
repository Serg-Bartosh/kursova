import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FundraiserModule } from "./fundraiser/fundraiser.module";
import { ActivityFeedModule } from "./activityFeed/fundraiser/activityFeed.module";
import { LogisticOfferModule } from "./logisticsOffer/LogisticsOffer.module";
import { UserModule } from "./user/logisticsOffer/user.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const uri = config.get<string>('MONGO_URI');
        return { uri };
      },
    }),

    FundraiserModule,
    LogisticOfferModule,
    ActivityFeedModule,
    UserModule,
  ],
})
export class AppModule { }
