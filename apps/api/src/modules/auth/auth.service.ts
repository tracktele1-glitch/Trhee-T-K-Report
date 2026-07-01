import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { UsersService } from '../users/users.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService,
        private readonly prisma: PrismaService,
    ) { }

    async register(payload: RegisterDto) {
        const hashedPassword = await bcrypt.hash(payload.password, 12);
        const user = await this.usersService.createUser({
            username: payload.username,
            email: payload.email,
            password: hashedPassword,
        });

        return {
            message: 'Registration successful',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        };
    }

    async login(payload: LoginDto) {
        const user = await this.usersService.findByEmail(payload.email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const passwordMatches = await bcrypt.compare(payload.password, user.password);
        if (!passwordMatches) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const accessToken = this.jwtService.sign({ sub: user.id, email: user.email });
        const refreshToken = await bcrypt.hash(`${user.id}-${Date.now()}`, 8);
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

        await this.prisma.session.create({
            data: {
                userId: user.id,
                refreshToken,
                expiresAt,
                ipAddress: 'unknown',
                userAgent: 'web-client',
            },
        });

        return {
            accessToken,
            refreshToken,
            expiresAt,
        };
    }

    async refresh(refreshToken: string) {
        const session = await this.prisma.session.findUnique({
            where: { refreshToken },
            include: { user: true },
        });

        if (!session || session.revoked || session.expiresAt < new Date()) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const accessToken = this.jwtService.sign({ sub: session.user.id, email: session.user.email });
        return { accessToken };
    }

    async logout(refreshToken: string) {
        const session = await this.prisma.session.findUnique({
            where: { refreshToken },
        });
        if (session) {
            await this.prisma.session.update({
                where: { id: session.id },
                data: { revoked: true },
            });
        }
        return { message: 'Logged out successfully' };
    }
}
