import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ActivityFeed, ActivityFeedDocument } from './activityFeed.schema';
import { CreateActivityFeedDto } from './dto/create_activityFeed.dto';
import { error } from 'console';

@Injectable()
export class ActivityFeedService {
  constructor(
    @InjectModel(ActivityFeed.name) private activityFeedModel: Model<ActivityFeedDocument>,
  ) { }

  async findAllFeeds(): Promise<ActivityFeed[]> {
    try {
      const feeds = await this.activityFeedModel.find().exec();
      if (!feeds || feeds.length === 0) {
        throw new NotFoundException('No activity feeds found');
      }
      return feeds

    } catch (error) {
      console.error('Error fetching activity feeds:', error);
      throw new NotFoundException('Error fetching activity feeds');
    }
  }

  async findById(id: string): Promise<ActivityFeed | null> {
    try {
      const feed = this.activityFeedModel.findById(id).lean().exec();
      if (feed === null) {
        throw new NotFoundException('Feed is not found');
      }
      return feed
    } catch (error) {
      console.error('Error fetching feed:', error);
      throw new NotFoundException('Error fetching feeds');
    }
  }

  async findByUserId(id: string): Promise<ActivityFeed[]> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid user ID: ${id}`);
    }

    const feeds = await this.activityFeedModel.find({ creatorId: id }).lean().exec();
    if (!feeds || feeds.length === 0) {
      throw new NotFoundException(`No activity feeds found for user ${id}`);
    }

    return feeds;
  }

  async updateFeed(id: string, dto: CreateActivityFeedDto): Promise<ActivityFeedDocument> {
    const feed = await this.activityFeedModel.findById(id);
    if (!feed) {
      throw new NotFoundException(`Activity feed with ID ${id} not found`);
    }

    Object.assign(feed, dto);
    return feed.save();
  }

  async createActivityFeed(dto: CreateActivityFeedDto): Promise<ActivityFeedDocument> {
    return this.activityFeedModel.create(dto);
  }
}
