import { Module } from "@nestjs/common";
import { ActivityFeedController } from "./activityFeed.controller";
import { ActivityFeedService } from "./activityFeed.service";
import { MongooseModule } from "@nestjs/mongoose";
import { ActivityFeed, ActivityFeedSchema } from "./activityFeed.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ActivityFeed.name, schema: ActivityFeedSchema }])
  ],
  controllers: [ActivityFeedController],
  providers: [ActivityFeedService],
})
export class ActivityFeedModule {

}