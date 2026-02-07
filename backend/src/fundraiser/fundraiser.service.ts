import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Fundraiser, FundraiserDocument } from './fundraiser.schema';
import { CreateFundraiserDto } from './dto/create_fundraiser.dto';

@Injectable()
export class FundraiserService {
  constructor(
    @InjectModel(Fundraiser.name) private fundraiserModel: Model<FundraiserDocument>,
  ) { }

  async findAllFundraiser(): Promise<Fundraiser[]> {
    try {
      const fundraisers = await this.fundraiserModel.find().lean().exec();

      if (!fundraisers || fundraisers.length === 0) {
        throw new NotFoundException('No fundraisers found');
      }

      return fundraisers;
    } catch (error) {
      console.error('Error fetching fundraisers:', error);
      throw new InternalServerErrorException('Failed to fetch fundraisers');
    }
  }

  async findById(id: string): Promise<Fundraiser> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid fundraiser ID format');
    }

    try {
      const fundraiser = await this.fundraiserModel.findById(id).lean().exec();

      if (!fundraiser) {
        throw new NotFoundException(`Fundraiser with ID ${id} not found`);
      }

      return fundraiser;
    } catch (error) {
      console.error(`Error fetching fundraiser by ID ${id}:`, error);
      throw new InternalServerErrorException('Failed to fetch fundraiser');
    }
  }

  async findByUserId(id: string): Promise<Fundraiser[]> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID format');
    }

    try {
      const fundraisers = await this.fundraiserModel.find({ creatorId: id }).lean().exec();

      if (!fundraisers || fundraisers.length === 0) {
        throw new NotFoundException('User has no fundraisers');
      }

      return fundraisers;
    } catch (error) {
      console.error(`Error fetching fundraisers for user ${id}:`, error);
      throw new InternalServerErrorException('Failed to fetch user fundraisers');
    }
  }

  async updateFundraiser(id: string, dto: CreateFundraiserDto): Promise<Fundraiser> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid fundraiser ID format');
    }

    try {
      const updated = await this.fundraiserModel.findByIdAndUpdate(id, dto, {
        new: true,
        runValidators: true,
      });

      if (!updated) {
        throw new NotFoundException(`Fundraiser with ID ${id} not found`);
      }

      return updated;
    } catch (error) {
      console.error(`Error updating fundraiser ${id}:`, error);
      throw new InternalServerErrorException('Failed to update fundraiser');
    }
  }

  async createFundraiser(dto: CreateFundraiserDto): Promise<Fundraiser> {
    if (!Types.ObjectId.isValid(dto.creatorId)) {
      throw new BadRequestException('Invalid creatorId');
    }

    try {
      return await this.fundraiserModel.create(dto);
    } catch (error) {
      console.error('Error creating fundraiser:', error);
      throw new InternalServerErrorException('Failed to create fundraiser');
    }
  }
}
