import { ActivityFeedService } from './activityFeed.service';
import { ActivityFeed } from './activityFeed.schema';
import { CreateActivityFeedDto } from './dto/create_activityFeed.dto';
export declare class ActivityFeedController {
    private readonly activityFeedService;
    constructor(activityFeedService: ActivityFeedService);
    getAllFeeds(): Promise<ActivityFeed[] | null>;
    getById(id: string): Promise<ActivityFeed | null>;
    getByUserId(id: string): Promise<ActivityFeed[] | null>;
    updateFeed(id: string, updateArticleActivityFeedDto: CreateActivityFeedDto): Promise<ActivityFeed>;
    createFeed(createArticleActivityFeedDto: CreateActivityFeedDto): Promise<ActivityFeed>;
}
