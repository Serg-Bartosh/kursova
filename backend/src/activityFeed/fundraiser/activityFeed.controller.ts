import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ActivityFeedService } from './activityFeed.service';
import { ActivityFeed } from './activityFeed.schema';
import { CreateActivityFeedDto } from './dto/create_activityFeed.dto';

@Controller('activity-feed')
export class ActivityFeedController {
  constructor(private readonly activityFeedService: ActivityFeedService) { }

  @Get('/show/all')
  getAllFeeds(): Promise<ActivityFeed[] | null> {
    return this.activityFeedService.findAllFeeds();
  }

  @Get('show/:id')
  getById(@Param('id') id: string): Promise<ActivityFeed | null> {
    return this.activityFeedService.findById(id);
  }

  @Get('show/all/:userId')
  getByUserId(@Param('userId') id: string): Promise<ActivityFeed[] | null> {
    return this.activityFeedService.findByUserId(id);
  }

  @Put('update/:id')
  async updateFeed(
    @Param('id') id: string,
    @Body() updateArticleActivityFeedDto: CreateActivityFeedDto
  ): Promise<ActivityFeed> {
    return this.activityFeedService.updateFeed(id, updateArticleActivityFeedDto);
  }

  @Post('create')
  async createFeed(
    @Body() createArticleActivityFeedDto: CreateActivityFeedDto
  ): Promise<ActivityFeed> {
    return this.activityFeedService.createActivityFeed(createArticleActivityFeedDto);
  }
}
