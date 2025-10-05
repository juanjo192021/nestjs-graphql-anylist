import { createParamDecorator, ExecutionContext, ForbiddenException } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { ValidRoles } from "../enums/valid-roles.enum";
import { User } from "src/users/entities/user.entity";

export const CurrentUser = createParamDecorator(
  ( roles: ValidRoles[] = [], context: ExecutionContext ) =>{
    
    // ctx nos permite acceder al contexto de la petición
    const ctx = GqlExecutionContext.create(context);
    // Primero pasa por el JwtAuthGuard
    // Luego por el interceptor
    // Luego por el pipe
    const user: User = ctx.getContext().req.user;

    if ( !user ) throw new Error('No user inside the request - make sure that the auth guard is being used');

    if ( roles.length === 0 ) return user;

    for ( const role of user.roles ) {
      if ( roles.includes(role as ValidRoles) ) return user;
    }
    throw new ForbiddenException(`User ${ user.fullName } need a valid role: [${ roles }]`);
})