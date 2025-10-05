import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { PassportModule } from '@nestjs/passport';
import { Module } from '@nestjs/common';
import { JwtStrategy } from './strategies/jwt.strategy';

import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';

import { UsersModule } from 'src/users/users.module';

@Module({
  // Los providers son los servicios y resolvers
  // Aqui van los JwtStrategy y otros strategies
  providers: [AuthResolver, AuthService, JwtStrategy],
  exports: [JwtStrategy, PassportModule, JwtModule],
  imports: [
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    // JwtModule es para trabajar con JSON Web Tokens
    // Esto sirve para firmar y verificar tokens
    JwtModule.registerAsync({
      imports: [ConfigModule],
      // inyectamos el ConfigService
      inject: [ConfigService],
      // Definimos la configuración del módulo de forma asíncrona
      // para poder usar el ConfigService y leer las variables de entorno
      // similar a la inyección de dependencias en los servicios
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '4h' },
      }),
    }),
    UsersModule,
  ],
})
export class AuthModule {}
