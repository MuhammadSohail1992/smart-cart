import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import { CreateUserDto } from '../auth/dto/create-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User> // inject TypeORM repository for CRUD
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    // create() just instantiates an entity instance; save() persists it
    const user = this.userRepo.create(dto);
    return this.userRepo.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepo.findOne({ where: { id } });
  }

  async findByKeycloakId(keycloakId: string) {
    return this.userRepo.findOne({ where: { keycloakId } });
  }

  async findOrCreateKeycloakUser(userInfo: any) {
    const keycloakId = userInfo.sub; // Keycloak unique ID

    // 1. Check if exists
    let user = await this.findByKeycloakId(keycloakId);

    if (user) {
      return user; // already in our DB
    }

    // 2. Create new local user
    const newUser = await this.create({
      email: userInfo.email,
      fullName: userInfo.name,
      keycloakId: keycloakId,
      password: '',
      role: UserRole.CUSTOMER
    });

    return newUser;
  }
}
