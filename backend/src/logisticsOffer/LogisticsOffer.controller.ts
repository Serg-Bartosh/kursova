import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { LogisticOfferService } from './LogisticsOffer.service';
import { LogisticOffer } from './LogisticsOffer.schema';
import { CreateLogisticOfferDto } from './dto/create_LogisticsOffer.dto';

@Controller('logistic')
export class LogisticOfferController {
  constructor(private readonly logisticOfferService: LogisticOfferService) { }

  @Get('/show/all')
  getAllFundraiser(): Promise<LogisticOffer[] | null> {
    return this.logisticOfferService.findAllLogisticsOffer();
  }

  @Get('show/:id')
  getById(@Param('id') id: string): Promise<LogisticOffer | null> {
    return this.logisticOfferService.findById(id);
  }

  @Get('show/all/:userId')
  getByUserId(@Param('userId') id: string): Promise<LogisticOffer[] | null> {
    return this.logisticOfferService.findByUserId(id);
  }

  @Put('update/:id')
  async updateFundraiser(
    @Param('id') id: string,
    @Body() updateLogisticOfferDto: CreateLogisticOfferDto
  ): Promise<LogisticOffer> {
    return this.logisticOfferService.updateLogisticsOffer(id, updateLogisticOfferDto);
  }
  create
  @Post('create')
  async createFundraiser(
    @Body() createLogisticOfferDto: CreateLogisticOfferDto
  ): Promise<LogisticOffer> {
    return this.logisticOfferService.createLogisticsOffer(createLogisticOfferDto);
  }
}
