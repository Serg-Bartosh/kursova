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
exports.LogisticOfferService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const LogisticsOffer_schema_1 = require("./LogisticsOffer.schema");
let LogisticOfferService = class LogisticOfferService {
    logisticOfferModel;
    constructor(logisticOfferModel) {
        this.logisticOfferModel = logisticOfferModel;
    }
    async findAllLogisticsOffer() {
        try {
            const offers = await this.logisticOfferModel.find().lean().exec();
            if (!offers || offers.length === 0) {
                throw new common_1.NotFoundException('No logistics offers found');
            }
            return offers;
        }
        catch (error) {
            console.error('Error fetching logistics offers:', error);
            throw new common_1.InternalServerErrorException('Failed to fetch logistics offers');
        }
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid logistics offer ID format');
        }
        try {
            const offer = await this.logisticOfferModel.findById(id).lean().exec();
            if (!offer) {
                throw new common_1.NotFoundException(`Logistics offer with ID ${id} not found`);
            }
            return offer;
        }
        catch (error) {
            console.error(`Error fetching logistics offer by ID ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to fetch logistics offer');
        }
    }
    async findByUserId(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid user ID format');
        }
        try {
            const offers = await this.logisticOfferModel.find({ creatorId: id }).lean().exec();
            if (!offers || offers.length === 0) {
                throw new common_1.NotFoundException('User has no logistics offers');
            }
            return offers;
        }
        catch (error) {
            console.error(`Error fetching logistics offers for user ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to fetch user logistics offers');
        }
    }
    async updateLogisticsOffer(id, dto) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid logistics offer ID format');
        }
        try {
            const updated = await this.logisticOfferModel.findByIdAndUpdate(id, dto, {
                new: true,
                runValidators: true,
            });
            if (!updated) {
                throw new common_1.NotFoundException(`Logistics offer with ID ${id} not found`);
            }
            return updated;
        }
        catch (error) {
            console.error(`Error updating logistics offer ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to update logistics offer');
        }
    }
    async createLogisticsOffer(dto) {
        if (!mongoose_2.Types.ObjectId.isValid(dto.creatorId)) {
            throw new common_1.BadRequestException('Invalid creatorId');
        }
        try {
            return await this.logisticOfferModel.create(dto);
        }
        catch (error) {
            console.error('Error creating logistics offer:', error);
            throw new common_1.InternalServerErrorException('Failed to create logistics offer');
        }
    }
};
exports.LogisticOfferService = LogisticOfferService;
exports.LogisticOfferService = LogisticOfferService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(LogisticsOffer_schema_1.LogisticOffer.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], LogisticOfferService);
//# sourceMappingURL=LogisticsOffer.service.js.map