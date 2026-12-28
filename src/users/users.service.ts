import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create.user.dto.js';
import { UserResponseDto } from './dto/user.response.dto.js';
import { UpdateUserDto } from './dto/update.user.dto.js';
import * as bcrypt from 'bcrypt'
import { conflictIfInUse } from '../common/database/conflict-if-in-use.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>) {}

  async findAll(): Promise<UserResponseDto[]> {
    const listaUsers: UserEntity[] =  await this.userRepository.find();
    return listaUsers.map(
      (u) => new UserResponseDto(u.id, u.name, u.email));
  }

  async getUserById(id: number): Promise<UserResponseDto> {
    const optionalUser = await this.userRepository.findOne({
      where: { id: id }
    });

    if (!optionalUser) {
      throw new NotFoundException({
        message: 'User not found',
      });
    }
    return new UserResponseDto(optionalUser.id, optionalUser.name, optionalUser.email);
  }

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    const userOptional: UserEntity | null = await this.userRepository.findOneBy({ email: dto.email });

    if (userOptional) throw new BadRequestException({ message: 'User already registered in this email' })

    const userEntity = new UserEntity();
    userEntity.name = dto.name;
    userEntity.email = dto.email;
    userEntity.password = await bcrypt.hash(dto.password, 10);
    await this.userRepository.save(userEntity);

    return new UserResponseDto(userEntity.id, userEntity.name, userEntity.email);
  }


  async updateUser(id: number, dto: UpdateUserDto): Promise<UserResponseDto> {
    const optionalUser = await this.userRepository.findOne({
      where: { id: id }
    });

    const emailOwner = await this.userRepository.findOne({
      where: { email: dto.email }
    });

    if (!optionalUser) throw new NotFoundException({ message: 'User not found' });

    if (emailOwner && emailOwner.id !== optionalUser.id) {
      throw new BadRequestException({ message: 'User already registered in this email' })
    }

    optionalUser.name = dto.name;
    optionalUser.email = dto.email.toLowerCase();
    optionalUser.password = await bcrypt.hash(dto.password, 10);
    await this.userRepository.save(optionalUser);

    return new UserResponseDto(
      optionalUser.id,
      optionalUser.name,
      optionalUser.email
    );

  }

  async delete(id: number): Promise<void> {
    const optionalUser = await this.userRepository.findOne({
      where: { id: id }
    });
    if (!optionalUser) throw new NotFoundException({ message: 'User not found' });

    await conflictIfInUse(
      () => this.userRepository.delete(id),
      'User has stock movements and cannot be deleted',
    );
  }


}
