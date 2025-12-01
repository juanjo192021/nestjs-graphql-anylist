import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from './../../users/entities/user.entity';
import {
  Column,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ListItem } from 'src/list-item/entities/list-item.entity';

@ObjectType()
@Entity({ name: 'lists' })
export class List {
  @Field(() => ID, { description: 'ID of the List' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => String, { description: 'Name of the List' })
  @Column('text', { unique: true })
  name: string;

  @Field(() => User, { description: 'User who owns the List' })
  @ManyToOne(() => User, (user) => user.lists, {
    nullable: false,
    lazy: true,
  })
  @Index('userId-list-index')
  user: User;

  @Field(() => [ListItem], { description: 'Items in the List' })
  @OneToMany(() => ListItem, (listItem) => listItem.list, { nullable: false, lazy: true })
  // La relación es de uno a muchos, una List puede tener muchos ListItem
  listItem: ListItem[];
}
