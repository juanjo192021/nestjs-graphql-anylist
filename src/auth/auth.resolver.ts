import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';

import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

import { LoginInput, SignupInput } from './dto/inputs';
import { AuthResponse } from './types/auth-response.type';
import { CurrentUser } from './decorators/user.decorator';
import { User } from '../users/entities/user.entity';
import { ValidRoles } from './enums/valid-roles.enum';

@Resolver(() => AuthResponse)
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse, { name: 'signup' })
  async signup(
    @Args('signupInput') signupInput: SignupInput,
  ): Promise<AuthResponse> {
    return this.authService.signup(signupInput);
  }

  // Mutation es para operaciones que modifican datos
  @Mutation(() => AuthResponse, { name: 'login' })
  async login(
    // Args para extraer los argumentos de la petición
    @Args('loginInput') loginInput: LoginInput,
  ): Promise<AuthResponse> {
    return this.authService.login(loginInput);
  }

  @Query(() => AuthResponse, { name: 'revalidate' })
  //@UseGuards( AuthGuard())
  // Los guards se ejecutan antes que los interceptores y los pipes
  // la finalidad es proteger las rutas y verificar si el usuario está autenticado
  @UseGuards(JwtAuthGuard)
  revalidateToken(
    // El CustomUser es un decorador personalizado que extrae el usuario del request
    // En conclusión, vamos a extraer información del body en el request
    // Esto nos regresa el usuario que fue validado en el JwtStrategy
    // Como parametro puede recibir un arreglo de roles
    // Si el usuario no tiene uno de esos roles, lanza un error
    // Si no se envía ningún rol, solo verifica que el usuario esté autenticado
    @CurrentUser([ValidRoles.admin]) user: User,
  ): AuthResponse {
    return this.authService.revalidateToken(user);
  }
}
