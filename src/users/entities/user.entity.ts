import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { ObjectType, Field } from '@nestjs/graphql';

import { Item } from './../../items/entities/item.entity';
import { List } from './../../lists/entities/list.entity';
  
@Entity({ name: 'users' })
@ObjectType()
export class User {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => String, { description: 'ID of the User' })
  id: string;

  @Column('text')
  @Field(() => String, { description: 'Full name of the User' })
  fullName: string;

  @Column('text', { unique: true })
  @Field(() => String, { description: 'Email of the User' })
  email: string;

  @Column('text')
  //@Field(() => String, { description: 'Password of the User' })
  password: string;

  @Column('text', { array: true, default: ['user'] })
  @Field(() => [String], { description: 'Roles of the User' })
  roles: string[];

  @Column('boolean', { default: true })
  @Field(() => Boolean, { description: 'Is the User active?' })
  isActive: boolean;

  //TODO: relaciones y otras cosas

  // Columna que llama al mismo usuario nuevamente
  @ManyToOne(() => User, (user) => user.lastUpdateBy, {
    nullable: true,
    lazy: true, // para que la relación se cargue solo cuando se solicite
  })
  @JoinColumn({ name: 'last_update_by' })
  @Field(() => User, {
    nullable: true,
    description: 'Last user who updated this user',
  })
  lastUpdateBy?: User;

  @OneToMany(() => Item, (item) => item.user, { lazy: true })
  //@Field(() => [Item], { description: 'List of items owned by the user' })
  items: Item[];

  @OneToMany(() => List, (list) => list.user)
  @Field(() => [List], { description: 'List of lists owned by the user' })
  lists: List[];
}
