// // import { Module } from '@nestjs/common';
// // import { AppController } from './app.controller';
// // import { AppService } from './app.service';

// // @Module({
// //   imports: [],
// //   controllers: [AppController],
// //   providers: [AppService],
// // })
// // export class AppModule {}

// import { Module } from '@nestjs/common';
// import { ConfigModule } from '@nestjs/config';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { User } from './users/user.entity';
// import { AuthModule } from './auth/auth.module';

// @Module({
//   imports: [
//     ConfigModule.forRoot({ isGlobal: true }), // loads .env
//     TypeOrmModule.forRoot({
//       type: 'postgres',
//       host: process.env.DB_HOST,
//       port: parseInt(process.env.DB_PORT || '5432', 10),
//       username: process.env.DB_USER,
//       password: process.env.DB_PASS,
//       database: process.env.DB_NAME,
//       entities: [User],
//       autoLoadEntities: true,
//       synchronize: true, // ⚠️ only for dev, auto creates tables
//     }),
//     AuthModule,
//   ],
// })
// export class AppModule {}

// // For later cleaner code and easy testing
// // TypeOrmModule.forRootAsync({
// //   imports: [ConfigModule],
// //   inject: [ConfigService],
// //   useFactory: (config: ConfigService) => ({
// //     type: 'postgres',
// //     host: config.get('DB_HOST'),
// //     port: parseInt(config.get('DB_PORT') || '5432', 10),
// //     username: config.get('DB_USER'),
// //     password: config.get('DB_PASS'),
// //     database: config.get('DB_NAME'),
// //     autoLoadEntities: true,
// //     synchronize: true,
// //   }),
// // }),

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME, // Changed from DB_USER
      password: process.env.DB_PASSWORD, // Changed from DB_PASS
      database: process.env.DB_DATABASE, // Changed from DB_NAME
      entities: [User],
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
  ],
})
export class AppModule {}
