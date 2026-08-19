import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async createGuestUser() {
    const guestNumber = Date.now();

    const user = await this.prisma.user.create({
      data: {
        name: `Guest ${guestNumber}`,
        isGuest: true,
      },
    });

    return {
      id: user.id,
      name: user.name,
      isGuest: user.isGuest,
    };
  }
}