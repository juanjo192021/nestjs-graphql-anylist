import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { User } from "../../users/entities/user.entity";
import { JwtPayload } from "../interfaces/jwt-payload.interface";
import { AuthService } from "../auth.service";

@Injectable()
// Estrategia para validar el JWT
// Se ejecuta cuando se usa el guard JwtAuthGuard
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService
  ) {
    super({
      secretOrKey: configService.get<string>('JWT_SECRET') || 'defaultSecret',
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      //ignoreExpiration: false,
    });
  }

  async validate(payload: JwtPayload): Promise<User> {

    // Aquí puedes agregar la lógica para validar el payload y retornar el usuario correspondiente
    const { id, iat, exp } = payload;
    const user = await this.authService.validateUserById(id);

    if (!user) throw new UnauthorizedException('Token no válido - JWT Strategy');

    return user;
  }
}