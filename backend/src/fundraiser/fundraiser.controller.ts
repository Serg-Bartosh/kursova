import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { FundraiserService } from './fundraiser.service';
import { Fundraiser } from './fundraiser.schema';
import { CreateFundraiserDto } from './dto/create_fundraiser.dto';

@Controller('fundraiser')
export class FundraiserController {
  constructor(private readonly fundraiserService: FundraiserService) { }

  @Get('/show/all')
  getAllFundraiser(): Promise<Fundraiser[] | null> {
    return this.fundraiserService.findAllFundraiser();
  }

  @Get('show/:id')
  getById(@Param('id') id: string): Promise<Fundraiser | null> {
    return this.fundraiserService.findById(id);
  }

  @Get('show/all/:userId')
  getByUserId(@Param('userId') id: string): Promise<Fundraiser[] | null> {
    return this.fundraiserService.findByUserId(id);
  }

  @Put('update/:id')
  async updateFundraiser(
    @Param('id') id: string,
    @Body() updateFundraiserDto: CreateFundraiserDto
  ): Promise<Fundraiser> {
    return this.fundraiserService.updateFundraiser(id, updateFundraiserDto);
  }

  @Post('create')
  async createFundraiser(
    @Body() createFundraiserDto: CreateFundraiserDto
  ): Promise<Fundraiser> {
    return this.fundraiserService.createFundraiser(createFundraiserDto);
  }
}
