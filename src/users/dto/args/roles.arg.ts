import { ArgsType, Field } from "@nestjs/graphql";
import { ValidRoles } from "../../../auth/enums/valid-roles.enum";
import { IsArray } from "class-validator";

@ArgsType()
// ArgsType es similar a InputType pero para argumentos en queries o mutations
export class ValidRolesArgs {

  @Field(() => [ValidRoles], { nullable: true, description: 'Roles to search users with' })
  @IsArray()
  roles: ValidRoles[];
}