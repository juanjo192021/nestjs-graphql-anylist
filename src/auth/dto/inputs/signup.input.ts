import { Field, InputType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

@InputType()
// El InputType es para definir un tipo de objeto que se va a recibir en las peticiones de GraphQL
export class SignupInput {

  @Field( () => String, { nullable: false } )
  @IsEmail()
  email: string;

  @Field( () => String )
  @IsNotEmpty()
  fullName: string;

  @Field( () => String )
  @MinLength(6)
  password: string;

}