import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Item } from './../items/entities/item.entity';
import { In, Repository } from 'typeorm';
import { User } from './../users/entities/user.entity';
import { SEED_ITEMS, SEED_USERS } from './data/seed-data';
import { UsersService } from './../users/users.service';
import { ItemsService } from 'src/items/items.service';

@Injectable()
export class SeedService {

  private isProduction: boolean;

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    private readonly usersService: UsersService,
    private readonly itemsService: ItemsService,
  ) {
    this.isProduction = this.configService.get<string>('STATE') === 'prod';
  }

  async executeSeed(): Promise<boolean> {
    
    if (this.isProduction) {
      throw new UnauthorizedException('Seed not allowed in production');
    }

    await this.deleteDatabase();
    const user: User = await this.loadUsers();
    
    await this.loadItems(user);

    return true;
  }

  async deleteDatabase() {
    await this.itemsRepository.createQueryBuilder()
      .delete()
      .where({})
      .execute();
    
    await this.usersRepository.createQueryBuilder()
      .delete()
      .where({})
      .execute(); 
  }

  async loadUsers(): Promise<User> {
    const users: User[] = [];

    for (const user of SEED_USERS) {
      
      users.push(await this.usersService.create(user));
    }

    return users[0];
  }

  async loadItems(user: User): Promise<void> {
    const itemsPromises: Promise<Item>[] = [];

    for (const item of SEED_ITEMS) {
      const fixedItem = {
        ...item,
        quantityUnits: item.quantityUnits === null ? undefined : item.quantityUnits,
      };
      itemsPromises.push(this.itemsService.create(fixedItem, user));
    }

    await Promise.all(itemsPromises);
  }  
}
