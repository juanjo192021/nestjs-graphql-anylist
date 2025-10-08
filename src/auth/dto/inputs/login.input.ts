import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsString } from 'class-validator';

@InputType()
export class LoginInput {
  @Field(() => String, { nullable: false })
  @IsEmail()
  email: string;

  @Field( () => String, { nullable: false } )
  @IsString()
  password: string;
}
