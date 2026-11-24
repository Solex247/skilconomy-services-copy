import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

const normalizeEmail = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

/** New passwords: length over complexity rules (NIST 800-63B). */
const NEW_PASSWORD_MIN = 12;

export class LoginDto {
  @ApiProperty({ example: 'ada@skilconomy.com' })
  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({ format: 'password' })
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  password!: string;
}

export class AcceptInvitationDto {
  @ApiProperty({ description: 'Token from the invitation e-mail link (?token=...)' })
  @IsString()
  @MinLength(20)
  @MaxLength(200)
  token!: string;

  @ApiProperty({ format: 'password', minLength: NEW_PASSWORD_MIN })
  @IsString()
  @MinLength(NEW_PASSWORD_MIN)
  @MaxLength(128)
  password!: string;
}

export class ForgotPasswordDto {
  @ApiProperty()
  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;
}

export class ResetPasswordDto extends AcceptInvitationDto {}

export class ChangePasswordDto {
  @ApiProperty({ format: 'password' })
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  currentPassword!: string;

  @ApiProperty({ format: 'password', minLength: NEW_PASSWORD_MIN })
  @IsString()
  @MinLength(NEW_PASSWORD_MIN)
  @MaxLength(128)
  newPassword!: string;
}

// ── Responses ──

export class AuthUserDto {
  @ApiProperty({ format: 'uuid' }) id!: string;
  @ApiProperty() email!: string;
  @ApiProperty() firstName!: string;
  @ApiProperty() lastName!: string;
  @ApiProperty({ enum: ['STAFF', 'STUDENT'] }) type!: string;
  @ApiProperty({ type: [String], example: ['FINANCE_OFFICER'] }) roles!: string[];
  @ApiProperty({ type: [String], example: ['payments:verify'] }) permissions!: string[];
}

export class AuthSessionDto {
  @ApiProperty({ type: AuthUserDto }) user!: AuthUserDto;
  @ApiProperty({
    description:
      'Also set as the sk_csrf cookie. Send it back in the X-CSRF-Token header on every POST/PUT/PATCH/DELETE.',
  })
  csrfToken!: string;
  @ApiPropertyOptional({ description: 'When the access cookie expires; call /auth/refresh before then.' })
  accessTokenExpiresAt?: string;
}

export class RefreshResultDto {
  @ApiProperty({ description: 'New CSRF token (also set as the sk_csrf cookie)' }) csrfToken!: string;
  @ApiProperty() accessTokenExpiresAt!: string;
}

export class MessageDto {
  @ApiProperty() message!: string;
}
