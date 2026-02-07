import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UserService as UserService } from './user.service';
import { User } from './user.schema';
import { CreateUserDto } from './dto/create_User.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Get('/show/all')
  getAllFundraiser(): Promise<User[] | null> {
    return this.userService.findAllUsers();
  }

  @Get('show/:id')
  getById(@Param('id') id: string): Promise<User | null> {
    return this.userService.findById(id);
  }

  @Put('update/:id')
  async updateUser(
    @Param('id') id: string,
    @Body() updateFundraiserDto: CreateUserDto
  ): Promise<User> {
    return this.userService.updateUser(id, updateFundraiserDto);
  }

  @Post('create')
  async createUser(
    @Body() createUserDto: CreateUserDto
  ): Promise<User> {
    return this.userService.createUser(createUserDto);
  }
}
