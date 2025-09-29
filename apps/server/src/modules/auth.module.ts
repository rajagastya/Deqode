import { Module } from '@nestjs/common';
import { AuthController } from '../routes/auth.controller';
import { PrismaService } from '../prisma.service';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [AuthController],
  providers: [PrismaService, JwtService],
  exports: [PrismaService]
})
export class AuthModule {}


