import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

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
}
