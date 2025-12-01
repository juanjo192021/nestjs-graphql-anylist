import {
  Column,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { ObjectType, Field, ID } from '@nestjs/graphql';

import { User } from './../../users/entities/user.entity';
import { ListItem } from 'src/list-item/entities/list-item.entity';

@Entity({ name: 'items' })
@ObjectType()
export class Item {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text')
  @Field(() => String)
  name: string;

  // @Column('int')
  // @Field(() => Float)
  // quantity: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  quantityUnits?: string; // g, ml, kg, tsp

  // Store

  // User

  @ManyToOne(() => User, (user) => user.items, {
    nullable: false,
    lazy: true,
    //onDelete: 'CASCADE',
  })
  @Index('userId-index')
  @Field(() => User, {
    nullable: false,
    description: 'The user who owns this item',
  })
  user: User;

  @Field(() => [ListItem], { description: 'Items in the List' })
  @OneToMany(() => ListItem, (listItem) => listItem.list, {
    nullable: false,
    lazy: true,
  })
  // La relación es de uno a muchos, ya que un Item puede tener muchos ListItem
  listItem: ListItem[];
}
