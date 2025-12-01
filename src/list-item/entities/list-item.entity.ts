import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Item } from './../../items/entities/item.entity';
import { List } from './../../lists/entities/list.entity';

@Entity('list_items')
@Unique('listItem-item', ['list', 'item'])
@ObjectType()
export class ListItem {
  @Field(() => ID, { description: 'ID of the ListItem' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => Number, { description: 'Quantity of the ListItem' })
  @Column({ type: 'numeric', default: 1 })
  quantity: number;

  @Field(() => Boolean, { description: 'Completion status of the ListItem' })
  @Column({ type: 'boolean', default: false })
  completed: boolean;

  @Field(() => List, { description: 'List to which the item belongs' })
  @ManyToOne(() => List, (list) => list.listItem, {
    nullable: false,
    lazy: true,
  })
  // La relación es de muchos a uno, muchos ListItem pueden pertenecer a una List
  list: List;

  @Field(() => Item, { description: 'Item associated with the ListItem' })
  @ManyToOne(() => Item, (item) => item.listItem, {
    nullable: false,
    lazy: true,
  })
  // La relación es de muchos a uno, muchos ListItem pueden pertenecer a un Item
  item: Item;
}
