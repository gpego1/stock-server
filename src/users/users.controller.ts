import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ParseIdPipe } from '../common/pipes/parse-id.pipe.js';
import { UsersService } from './users.service.js';
import { UserResponseDto } from './dto/user.response.dto.js';
import { CreateUserDto } from './dto/create.user.dto.js';
import { UpdateUserDto } from './dto/update.user.dto.js';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {
  }

  @Get()
  async getAllUsers(): Promise<UserResponseDto[]> {
    return await this.userService.findAll();
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIdPipe) id: number): Promise<UserResponseDto> {
    return this.userService.getUserById(id);
  }

  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
    return await this.userService.createUser(dto);
  }

  @Put(':id')
  async updateUser(
    @Param('id', ParseIdPipe) id: number,
    @Body() dto: UpdateUserDto): Promise<UserResponseDto> {
    return await this.userService.updateUser(id, dto);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseIdPipe) id: number): Promise<void> {
    await this.userService.delete(id);
  }
}
