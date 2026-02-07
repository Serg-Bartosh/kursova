"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogisticOfferModule = void 0;
const common_1 = require("@nestjs/common");
const LogisticsOffer_controller_1 = require("./LogisticsOffer.controller");
const LogisticsOffer_service_1 = require("./LogisticsOffer.service");
const mongoose_1 = require("@nestjs/mongoose");
const LogisticsOffer_schema_1 = require("./LogisticsOffer.schema");
let LogisticOfferModule = class LogisticOfferModule {
};
exports.LogisticOfferModule = LogisticOfferModule;
exports.LogisticOfferModule = LogisticOfferModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: LogisticsOffer_schema_1.LogisticOffer.name, schema: LogisticsOffer_schema_1.LogisticOfferSchema }])
        ],
        controllers: [LogisticsOffer_controller_1.LogisticOfferController],
        providers: [LogisticsOffer_service_1.LogisticOfferService],
    })
], LogisticOfferModule);
//# sourceMappingURL=LogisticsOffer.module.js.map