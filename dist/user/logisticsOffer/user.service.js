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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let UserService = class UserService {
    userModel;
    constructor(userModel) {
        this.userModel = userModel;
    }
    async findAllUsers() {
        try {
            const users = await this.userModel.find().lean().exec();
            if (!users || users.length === 0) {
                throw new common_1.NotFoundException('No users found');
            }
            return users;
        }
        catch (error) {
            console.error('Error fetching users:', error);
            throw new common_1.InternalServerErrorException('Failed to fetch users');
        }
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid user ID format');
        }
        try {
            const user = await this.userModel.findById(id).lean().exec();
            if (!user) {
                throw new common_1.NotFoundException(`User with ID ${id} not found`);
            }
            return user;
        }
        catch (error) {
            console.error(`Error fetching user by ID ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to fetch user');
        }
    }
    async updateUser(id, dto) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid user ID format');
        }
        try {
            const user = await this.userModel.findById(id);
            if (!user) {
                throw new common_1.NotFoundException(`User with ID ${id} not found`);
            }
            Object.assign(user, dto);
            return user.save();
        }
        catch (error) {
            console.error(`Error updating user ${id}:`, error);
            throw new common_1.InternalServerErrorException('Failed to update user');
        }
    }
    async createUser(dto) {
        try {
            return await this.userModel.create(dto);
        }
        catch (error) {
            console.error('Error creating user:', error);
            throw new common_1.InternalServerErrorException('Failed to create user');
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UserService);
//# sourceMappingURL=user.service.js.map