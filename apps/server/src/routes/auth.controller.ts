import { Body, Controller, Post } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

interface RegisterDto { email: string; password: string }
interface LoginDto { email: string; password: string }

@Controller('auth')
export class AuthController {
  constructor(private prisma: PrismaService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const passwordHash = await bcrypt.hash(body.password, 10);
    const user = await this.prisma.user.create({ data: { email: body.email, passwordHash } });
    return { id: user.id, email: user.email };
  }

  @Post('login')
  async login(@Body() body: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: body.email } });
    if (!user) return { error: 'Invalid credentials' };
    const ok = await bcrypt.compare(body.password, user.passwordHash);
    if (!ok) return { error: 'Invalid credentials' };
    const jwtSecret = process.env.JWT_SECRET || 'change_me';
    const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: '7d' });
    return { token, userId: user.id, email: user.email };
  }
}


