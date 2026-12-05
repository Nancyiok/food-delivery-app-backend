import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { AuthDto } from './dto/auth.dto.js';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {

  }
  async register(dto: AuthDto) {
    return 'This action adds a new auth';
  }
}
