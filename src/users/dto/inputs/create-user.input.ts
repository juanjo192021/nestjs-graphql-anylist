import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

@InputType()
export class CreateUserInput {
  @Field(() => String, {
    nullable: false,
    description: 'Email of the User',
  })
  @IsEmail()
  email: string;

  @Field(() => String, {
    nullable: false,
    description: 'Full name of the User',
  })
  @IsNotEmpty()
  fullName: string;

  @Field(() => String, {
    nullable: false,
    description: 'Password of the User',
  })
  @MinLength(6)
  password: string;
}
