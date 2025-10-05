import { Field, ObjectType } from "@nestjs/graphql";
import { User } from "src/users/entities/user.entity";

@ObjectType()
// El ObjectType es para definir un tipo de objeto que se va a devolver en las respuestas de GraphQL
export class AuthResponse {
  @Field(() => String, { description: 'Authentication Token' })
  token: string;

  @Field(() => User, { description: 'Authenticated User' })
  user : User;
}