"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityFeedModule = void 0;
const common_1 = require("@nestjs/common");
const activityFeed_controller_1 = require("./activityFeed.controller");
const activityFeed_service_1 = require("./activityFeed.service");
const mongoose_1 = require("@nestjs/mongoose");
const activityFeed_schema_1 = require("./activityFeed.schema");
let ActivityFeedModule = class ActivityFeedModule {
};
exports.ActivityFeedModule = ActivityFeedModule;
exports.ActivityFeedModule = ActivityFeedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: activityFeed_schema_1.ActivityFeed.name, schema: activityFeed_schema_1.ActivityFeedSchema }])
        ],
        controllers: [activityFeed_controller_1.ActivityFeedController],
        providers: [activityFeed_service_1.ActivityFeedService],
    })
], ActivityFeedModule);
//# sourceMappingURL=activityFeed.module.js.map