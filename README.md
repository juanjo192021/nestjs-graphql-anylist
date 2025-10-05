<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Dev

1. Clonar el proyecto
2. Copiar el ```env.template``` y renombar a ```.env```
3. Ejecutar
```
yarn install
```
4. Levantar la imagen (Docker desktop)
```
docker-compose up -d
```

5. Levantar el backend de Nest
```
yarn start:dev
```

6. Visiar el sitio
```
localhost:3000/graphql
```

## Instalaciones realizadas

```
yarn add @nestjs/graphql @nestjs/apollo @apollo/server@^4.12.2 graphql
yarn add apollo-server-core
yarn add @nestjs/typeorm typeorm pg
yarn add @nestjs/config
yarn add class-validator class-transformer
yarn add bcrypt 
yarn add -D @types/bcrypt
yarn add @nestjs/passport passport
yarn add @nestjs/jwt passport-jwt
yarn add -D @types/passport-jwt
```