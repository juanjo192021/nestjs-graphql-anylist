import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateItemInput, UpdateItemInput } from './dto/inputs';
import { Item } from './entities/item.entity';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './../users/entities/user.entity';
import { PaginationArgs, SearchArgs } from '../common/dto/args';

@Injectable()
export class ItemsService {

  constructor(
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>,
  ) {}

  async create(createItemInput: CreateItemInput, user: User): Promise<Item> {
    const item = this.itemsRepository.create({
      // Deseestructuramos el createItemInput
      ...createItemInput,
      // Asignamos el usuario actual al item
      user,
    });
    return await this.itemsRepository.save(item);
  }

  async findAll(user: User, paginationArgs: PaginationArgs, searchArgs: SearchArgs): Promise<Item[]> {
    
    const { limit, offset } = paginationArgs;
    const { search } = searchArgs;

    // select * from items where userId = user.id
    // return await this.itemsRepository.find({
    //   where: {
    //     user: {
    //       id: user.id,
    //     },
    //     name: Like(`%${search?.toLowerCase() || ''}%`), // select * from items where name like '%search%'
    //   },
    //   take: limit,
    //   skip: offset,
    // });
    const queryBuilder = this.itemsRepository.createQueryBuilder('item')
      .take(limit)
      .skip(offset)
      .where('item.userId = :userId', { userId: user.id });

    if (search){
      queryBuilder.andWhere('LOWER(item.name) like :name', { name: `%${search?.toLowerCase() || ''}%` });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string, user: User): Promise<Item> {

    const item = await this.itemsRepository.findOneBy({
      id, 
      user: { 
        id: user.id 
      },
    });

    if (!item) throw new NotFoundException(`Item with id ${id} not found`);

    //item.user = user;

    return item;
  }

  async update(id: string, updateItemInput: UpdateItemInput, user: User): Promise<Item> {

    // Validamos que el item exista y pertenezca al usuario
    await this.findOne(id, user);

    // Preload crea una nueva entidad y le asigna los valores del updateItemInput
    // y busca en la base de datos el item con el id
    // si no lo encuentra devuelve undefined
    // si lo encuentra devuelve la entidad con los valores actualizados
    // pero no la guarda en la base de datos
    const item = await this.itemsRepository.preload(updateItemInput);
    //const item = await this.itemsRepository.preload({...updateItemInput,user});

    if (!item) throw new NotFoundException(`Item with id ${id} not found`);

    return this.itemsRepository.save(item);
  }

  async remove(id: string, user: User): Promise<Item> {
    // TODO: soft delete, integridad referencial
    const item = await this.findOne(id, user);

    await this.itemsRepository.remove(item);

    return {...item, id};
  }

  async itemCountByUser(user: User): Promise<number> {
    return this.itemsRepository.count({
      where: {
        user: {
          id: user.id,
        },
      },
    });
  }
}
