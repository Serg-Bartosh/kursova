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
exports.FundraiserController = void 0;
const common_1 = require("@nestjs/common");
const fundraiser_service_1 = require("./fundraiser.service");
const create_fundraiser_dto_1 = require("./dto/create_fundraiser.dto");
let FundraiserController = class FundraiserController {
    fundraiserService;
    constructor(fundraiserService) {
        this.fundraiserService = fundraiserService;
    }
    getAllFundraiser() {
        return this.fundraiserService.findAllFundraiser();
    }
    getById(id) {
        return this.fundraiserService.findById(id);
    }
    getByUserId(id) {
        return this.fundraiserService.findByUserId(id);
    }
    async updateFundraiser(id, updateFundraiserDto) {
        return this.fundraiserService.updateFundraiser(id, updateFundraiserDto);
    }
    async createFundraiser(createFundraiserDto) {
        return this.fundraiserService.createFundraiser(createFundraiserDto);
    }
};
exports.FundraiserController = FundraiserController;
__decorate([
    (0, common_1.Get)('/show/all'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FundraiserController.prototype, "getAllFundraiser", null);
__decorate([
    (0, common_1.Get)('show/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FundraiserController.prototype, "getById", null);
__decorate([
    (0, common_1.Get)('show/all/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FundraiserController.prototype, "getByUserId", null);
__decorate([
    (0, common_1.Put)('update/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_fundraiser_dto_1.CreateFundraiserDto]),
    __metadata("design:returntype", Promise)
], FundraiserController.prototype, "updateFundraiser", null);
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_fundraiser_dto_1.CreateFundraiserDto]),
    __metadata("design:returntype", Promise)
], FundraiserController.prototype, "createFundraiser", null);
exports.FundraiserController = FundraiserController = __decorate([
    (0, common_1.Controller)('fundraiser'),
    __metadata("design:paramtypes", [fundraiser_service_1.FundraiserService])
], FundraiserController);
//# sourceMappingURL=fundraiser.controller.js.map