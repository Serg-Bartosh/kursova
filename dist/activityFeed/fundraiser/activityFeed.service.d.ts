import { Model } from 'mongoose';
import { ActivityFeed, ActivityFeedDocument } from './activityFeed.schema';
import { CreateActivityFeedDto } from './dto/create_activityFeed.dto';
export declare class ActivityFeedService {
    private activityFeedModel;
    constructor(activityFeedModel: Model<ActivityFeedDocument>);
    findAllFeeds(): Promise<ActivityFeed[]>;
    findById(id: string): Promise<ActivityFeed | null>;
    findByUserId(id: string): Promise<ActivityFeed[]>;
    updateFeed(id: string, dto: CreateActivityFeedDto): Promise<ActivityFeedDocument>;
    createActivityFeed(dto: CreateActivityFeedDto): Promise<ActivityFeedDocument>;
}
