"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityFeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const activityFeed_schema_1 = require("./activityFeed.schema");
let ActivityFeedService = class ActivityFeedService {
    activityFeedModel;
    constructor(activityFeedModel) {
        this.activityFeedModel = activityFeedModel;
    }
    async findAllFeeds() {
        try {
            const feeds = await this.activityFeedModel.find().exec();
            if (!feeds || feeds.length === 0) {
                throw new common_1.NotFoundException('No activity feeds found');
            }
            return feeds;
        }
        catch (error) {
            console.error('Error fetching activity feeds:', error);
            throw new common_1.NotFoundException('Error fetching activity feeds');
        }
    }
    async findById(id) {
        try {
            const feed = this.activityFeedModel.findById(id).lean().exec();
            if (feed === null) {
                throw new common_1.NotFoundException('Feed is not found');
            }
            return feed;
        }
        catch (error) {
            console.error('Error fetching feed:', error);
            throw new common_1.NotFoundException('Error fetching feeds');
        }
    }
    async findByUserId(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.NotFoundException(`Invalid user ID: ${id}`);
        }
        const feeds = await this.activityFeedModel.find({ creatorId: id }).lean().exec();
        if (!feeds || feeds.length === 0) {
            throw new common_1.NotFoundException(`No activity feeds found for user ${id}`);
        }
        return feeds;
    }
    async updateFeed(id, dto) {
        const feed = await this.activityFeedModel.findById(id);
        if (!feed) {
            throw new common_1.NotFoundException(`Activity feed with ID ${id} not found`);
        }
        Object.assign(feed, dto);
        return feed.save();
    }
    async createActivityFeed(dto) {
        return this.activityFeedModel.create(dto);
    }
};
exports.ActivityFeedService = ActivityFeedService;
exports.ActivityFeedService = ActivityFeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(activityFeed_schema_1.ActivityFeed.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ActivityFeedService);
//# sourceMappingURL=activityFeed.service.js.map