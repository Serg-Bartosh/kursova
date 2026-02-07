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
exports.FundraiserService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const fundraiser_schema_1 = require("./fundraiser.schema");
let FundraiserService = class FundraiserService {
    fundraiserModel;
    constructor(fundraiserModel) {
        this.fundraiserModel = fundraiserModel;
    }
    async findAllFundraiser() {
        try {
            const fundraisers = await this.fundraiserModel.find().lean().exec();
            if (!fundraisers || fundraisers.length === 0) {
                throw new common_1.NotFoundException('No fundraisers found');
            }
            return fundraisers;
        }
        catch (error) {
            console.error('Error fetching fundraisers:', error);
            throw new common_1.InternalServerErrorException('Failed to fetch fundraisers');
        }
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid fundraiser ID format');
        }
        try {
            const fundraiser = await this.fundraiserModel.findById(id).lean().exec();
            if (!fundraiser) {
                throw new common_1.NotFoundException(`Fundraiser with ID ${id} not found`);
            }
            return fundraiser;
        }
        catch (error) {
            console.error(`Error fetching fundraiser by ID ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to fetch fundraiser');
        }
    }
    async findByUserId(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid user ID format');
        }
        try {
            const fundraisers = await this.fundraiserModel.find({ creatorId: id }).lean().exec();
            if (!fundraisers || fundraisers.length === 0) {
                throw new common_1.NotFoundException('User has no fundraisers');
            }
            return fundraisers;
        }
        catch (error) {
            console.error(`Error fetching fundraisers for user ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to fetch user fundraisers');
        }
    }
    async updateFundraiser(id, dto) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid fundraiser ID format');
        }
        try {
            const updated = await this.fundraiserModel.findByIdAndUpdate(id, dto, {
                new: true,
                runValidators: true,
            });
            if (!updated) {
                throw new common_1.NotFoundException(`Fundraiser with ID ${id} not found`);
            }
            return updated;
        }
        catch (error) {
            console.error(`Error updating fundraiser ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to update fundraiser');
        }
    }
    async createFundraiser(dto) {
        if (!mongoose_2.Types.ObjectId.isValid(dto.creatorId)) {
            throw new common_1.BadRequestException('Invalid creatorId');
        }
        try {
            return await this.fundraiserModel.create(dto);
        }
        catch (error) {
            console.error('Error creating fundraiser:', error);
            throw new common_1.InternalServerErrorException('Failed to create fundraiser');
        }
    }
};
exports.FundraiserService = FundraiserService;
exports.FundraiserService = FundraiserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(fundraiser_schema_1.Fundraiser.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], FundraiserService);
//# sourceMappingURL=fundraiser.service.js.map