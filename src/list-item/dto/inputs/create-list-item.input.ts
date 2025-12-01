import { InputType, Int, Field, ID } from '@nestjs/graphql';
import { IsBoolean, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

@InputType()
export class CreateListItemInput {
  @Field(() => Number, {
    nullable: true,
    description: 'Quantity of the ListItem',
    defaultValue: 0,
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  quantity: number = 0;

  @Field(() => Boolean, {
    nullable: true,
    description: 'Completion status of the ListItem',
    defaultValue: false,
  })
  @IsBoolean()
  @IsOptional()
  completed: boolean = false;

  @Field(() => ID, {
    nullable: false,
    description: 'ID of the List to which the item belongs',
  })
  @IsUUID()
  listId: string;

  @Field(() => ID, {
    nullable: false,
    description: 'ID of the Item associated with the ListItem',
  })
  @IsUUID()
  itemId: string;
}
