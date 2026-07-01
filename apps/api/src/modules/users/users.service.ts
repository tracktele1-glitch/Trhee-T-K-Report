import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

    async createUser(data: { username: string; email: string; password: string }) {
        return this.prisma.user.create({
            data: {
                username: data.username,
                email: data.email,
                password: data.password,
            },
        });
    }

    async findByEmail(email: string) {
        return this.prisma.user.findUnique({ where: { email } });
    }

    async findById(id: string) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                username: true,
                email: true,
                displayName: true,
                avatarUrl: true,
                bannerUrl: true,
                bio: true,
                phone: true,
                country: true,
                language: true,
                theme: true,
                onlineStatus: true,
                lastSeen: true,
                privacySettings: true,
            },
        });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
}
