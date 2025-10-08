import { InputType, Int, Field, Float } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsPositive, IsString } from 'class-validator';

@InputType()
export class CreateItemInput {
  
  @Field(() => String, { nullable: false })
  @IsNotEmpty()
  @IsString()
  name: string;

  // @Field(() => Float, { nullable: false })
  // @IsPositive()
  // quantity: number;

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  quantityUnits?: string; // g, ml, kg, tsp
}
