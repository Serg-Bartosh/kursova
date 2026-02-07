import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { LogisticOffer, LogisticOfferDocument } from './LogisticsOffer.schema';
import { CreateLogisticOfferDto } from './dto/create_LogisticsOffer.dto';

@Injectable()
export class LogisticOfferService {
  constructor(
    @InjectModel(LogisticOffer.name) private logisticOfferModel: Model<LogisticOfferDocument>,
  ) { }
  async findAllLogisticsOffer(): Promise<LogisticOffer[]> {
    try {
      const offers = await this.logisticOfferModel.find().lean().exec();

      if (!offers || offers.length === 0) {
        throw new NotFoundException('No logistics offers found');
      }

      return offers;
    } catch (error) {
      console.error('Error fetching logistics offers:', error);
      throw new InternalServerErrorException('Failed to fetch logistics offers');
    }
  }

  async findById(id: string): Promise<LogisticOffer> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid logistics offer ID format');
    }

    try {
      const offer = await this.logisticOfferModel.findById(id).lean().exec();

      if (!offer) {
        throw new NotFoundException(`Logistics offer with ID ${id} not found`);
      }

      return offer;
    } catch (error) {
      console.error(`Error fetching logistics offer by ID ${id}:`, error);
      throw new InternalServerErrorException('Failed to fetch logistics offer');
    }
  }

  async findByUserId(id: string): Promise<LogisticOffer[]> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID format');
    }

    try {
      const offers = await this.logisticOfferModel.find({ creatorId: id }).lean().exec();

      if (!offers || offers.length === 0) {
        throw new NotFoundException('User has no logistics offers');
      }

      return offers;
    } catch (error) {
      console.error(`Error fetching logistics offers for user ${id}:`, error);
      throw new InternalServerErrorException('Failed to fetch user logistics offers');
    }
  }

  async updateLogisticsOffer(id: string, dto: CreateLogisticOfferDto): Promise<LogisticOffer> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid logistics offer ID format');
    }

    try {
      const updated = await this.logisticOfferModel.findByIdAndUpdate(id, dto, {
        new: true,
        runValidators: true,
      });

      if (!updated) {
        throw new NotFoundException(`Logistics offer with ID ${id} not found`);
      }

      return updated;
    } catch (error) {
      console.error(`Error updating logistics offer ${id}:`, error);
      throw new InternalServerErrorException('Failed to update logistics offer');
    }
  }

  async createLogisticsOffer(dto: CreateLogisticOfferDto): Promise<LogisticOffer> {
    if (!Types.ObjectId.isValid(dto.creatorId)) {
      throw new BadRequestException('Invalid creatorId');
    }

    try {
      return await this.logisticOfferModel.create(dto);
    } catch (error) {
      console.error('Error creating logistics offer:', error);
      throw new InternalServerErrorException('Failed to create logistics offer');
    }
  }

}
