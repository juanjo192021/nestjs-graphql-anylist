import { Field, InputType } from '@nestjs/graphql';
import { IsEmail } from 'class-validator';

@InputType()
export class LoginInput {
  @Field(() => String, { nullable: false })
  @IsEmail()
  email: string;

  @Field( () => String, { nullable: false } )
  @IsEmail()
  password: string;
}
