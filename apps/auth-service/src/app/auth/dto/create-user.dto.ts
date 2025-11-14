import { IsEmail, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../users/user.entity';

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsString()
  fullName?: string;

  @IsString()
  role!: UserRole;

  @IsString()
  keycloakId?: string;  
}
