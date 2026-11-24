import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CookieService } from './cookie.service.js';
import { PasswordService } from './password.service.js';
import { TokenService } from './token.service.js';

// The global guards (CSRF, JWT, permissions) are registered in AppModule so their order is explicit.
@Module({
  imports: [JwtModule.register({})], // secret and options are passed per call in TokenService
  controllers: [AuthController],
  providers: [AuthService, TokenService, PasswordService, CookieService],
  exports: [TokenService, PasswordService],
})
export class AuthModule {}
