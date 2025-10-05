import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SignupInput } from '../auth/dto/inputs/signup.input';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  
  private logger: Logger = new Logger('UsersService');

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>
  ) {}

  async create(signupInput: SignupInput): Promise<User> {

    try {
      const newUser = this.usersRepository.create({
        ...signupInput,
        password: bcrypt.hashSync(signupInput.password, 10)// El salt 10 ayuda a generar hashes diferentes para la misma contraseña
      });
      return await this.usersRepository.save(newUser);
    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findAll(): Promise<User[]> {
    return [];
  }

  async findOneByEmail(email: string): Promise<User> {

    try {
      return await this.usersRepository.findOneByOrFail({ email });
    } catch (error) {
      throw new NotFoundException(`User with email ${email} not found`);
      // Otra forma de hacerlo
      // console.log(error);
      // this.handleDBErrors({
      //   code: 'error-001',
      //   detail: `User with email ${email} not found`
      // });
    }
  }

  async findOneById(id: string): Promise<User> {

    try {
      return await this.usersRepository.findOneByOrFail({ id });
    } catch (error) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
  }

  async block(id: string): Promise<User> {
    return new User();
  }

  private handleDBErrors(error: any): never {
    if (error.code === '23505') throw new BadRequestException(error.detail.replace('Key ', ''));
    
    if (error.code === 'error-001') throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new BadRequestException('Please check server logs');
  }
}
