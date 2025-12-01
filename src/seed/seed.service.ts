import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Item } from './../items/entities/item.entity';
import { Repository } from 'typeorm';
import { User } from './../users/entities/user.entity';
import { SEED_ITEMS, SEED_LISTS, SEED_USERS } from './data/seed-data';
import { UsersService } from './../users/users.service';
import { ItemsService } from './../items/items.service';
import { ListItem } from './../list-item/entities/list-item.entity';
import { List } from './../lists/entities/list.entity';
import { ListItemService } from './../list-item/list-item.service';
import { ListsService } from './../lists/lists.service';

@Injectable()
export class SeedService {
  private isProduction: boolean;

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    @InjectRepository(ListItem)
    private readonly listItemsRepository: Repository<ListItem>,

    @InjectRepository(List)
    private readonly listsRepository: Repository<List>,

    private readonly usersService: UsersService,
    private readonly itemsService: ItemsService,
    private readonly listsService: ListsService,
    private readonly listItemService: ListItemService,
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

    const list: List = await this.loadLists(user);

    const items = await this.itemsService.findAll(
      user,
      { limit: 15, offset: 0 },
      {},
    );

    await this.loadListItems(list, items);

    return true;
  }

  async deleteDatabase() {
    // ListItem
    await this.listItemsRepository
      .createQueryBuilder()
      .delete()
      .where({})
      .execute();

    // Listas
    await this.listsRepository
      .createQueryBuilder()
      .delete()
      .where({})
      .execute();

    // Borrar items
    await this.itemsRepository
      .createQueryBuilder()
      .delete()
      .where({})
      .execute();

    // Borrar users
    await this.usersRepository
      .createQueryBuilder()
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
        quantityUnits:
          item.quantityUnits === null ? undefined : item.quantityUnits,
      };
      itemsPromises.push(this.itemsService.create(fixedItem, user));
    }

    await Promise.all(itemsPromises);
  }

  async loadLists(user: User): Promise<List> {
    const lists: List[] = [];

    for (const list of SEED_LISTS) {
      lists.push(await this.listsService.create(list, user));
    }

    return lists[0];
  }

  async loadListItems(
    list: List, 
    items: Item[]
  ): Promise<void> {
    
    for (const item of items) {
      this.listItemService.create({
        quantity: Math.ceil(Math.random() * 10),
        completed: Math.random() < 0.5,
        listId: list.id,
        itemId: item.id,
      });
    }
  }
}
