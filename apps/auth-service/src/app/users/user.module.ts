import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // registers User entity for DB operations
  providers: [UserService], // makes the service available within this module
  exports: [UserService], // exports so AuthModule can inject UserService
})
export class UserModule {}
