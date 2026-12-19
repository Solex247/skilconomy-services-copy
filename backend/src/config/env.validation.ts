import { plainToInstance, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  Max,
  Min,
  MinLength,
  ValidateIf,
  validateSync,
} from 'class-validator';

export enum NodeEnv {
  Development = 'development',
  Test = 'test',
  Production = 'production',
}

export class EnvironmentVariables {
  @IsEnum(NodeEnv)
  NODE_ENV: NodeEnv = NodeEnv.Development;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT: number = 4000;

  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;

  @IsString()
  @IsNotEmpty()
  DIRECT_URL!: string;

  /** PEM text of the database CA (Supabase: Database > Settings > SSL Configuration). Optional. */
  @IsOptional()
  @IsString()
  DATABASE_SSL_CA?: string;

  /** "false" = encrypt without verifying the server certificate. Staging fallback only. */
  @IsOptional()
  @IsString()
  DATABASE_SSL_VERIFY?: string;

  @IsString()
  @IsNotEmpty()
  CORS_ORIGINS: string = 'http://localhost:3000';

  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  SWAGGER_ENABLED: boolean = false;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  THROTTLE_TTL_MS: number = 60_000;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  THROTTLE_LIMIT: number = 100;

  // ── Authentication ──
  /** HS256 signing secret for access tokens. Generate: node -p "require('crypto').randomBytes(48).toString('base64url')" */
  @IsString()
  @MinLength(32, { message: 'JWT_ACCESS_SECRET must be at least 32 characters' })
  JWT_ACCESS_SECRET!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(60)
  ACCESS_TOKEN_TTL_MINUTES: number = 15;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(30)
  REFRESH_TOKEN_TTL_DAYS: number = 7;

  /** Hard cap on a session's life, however often it is refreshed. */
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(90)
  SESSION_MAX_DAYS: number = 30;

  @Type(() => Number)
  @IsInt()
  @Min(3)
  @Max(20)
  LOGIN_MAX_ATTEMPTS: number = 5;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  LOGIN_LOCKOUT_MINUTES: number = 15;

  /**
   * Share cookies across subdomains, e.g. ".skilconomy.com" so services., training. and api.
   * all see them. Leave empty locally (cookies then belong to the exact host).
   */
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @Matches(/^\.?[a-z0-9.-]+$/i, { message: 'COOKIE_DOMAIN must be a bare domain like .skilconomy.com' })
  COOKIE_DOMAIN?: string;

  /** lax works when frontend and API share a registrable domain (they will on skilconomy.com). */
  @IsEnum(['lax', 'strict', 'none'])
  COOKIE_SAME_SITE: 'lax' | 'strict' | 'none' = 'lax';

  /** Frontend pages the e-mailed links point to; the one-time token is appended as ?token=... */
  @IsUrl({ require_tld: false })
  INVITATION_URL: string = 'http://localhost:3000/set-password';

  @IsUrl({ require_tld: false })
  PASSWORD_RESET_URL: string = 'http://localhost:3000/reset-password';

  /** How long the e-mailed "set your password" (activation) link works. Default 72 h. Keep it generous: a student may read the e-mail days later. */
  @Type(() => Number)
  @IsInt()
  @Min(5)
  @Max(10_080)
  INVITATION_TTL_MINUTES: number = 4320;

  /** How long a "reset your password" link works. Default 60 min. */
  @Type(() => Number)
  @IsInt()
  @Min(5)
  @Max(1_440)
  PASSWORD_RESET_TTL_MINUTES: number = 60;

  /**
   * Where private uploads (payment proofs, course files) are kept. "local" writes to STORAGE_LOCAL_DIR:
   * development and tests only, and refused in production because Render's disk is wiped on every deploy.
   * "s3" uses any S3-compatible bucket (Cloudflare R2 recommended) through the S3_* settings below.
   */
  @IsEnum(['local', 's3'])
  STORAGE_DRIVER: 'local' | 's3' = 'local';

  @IsString()
  STORAGE_LOCAL_DIR: string = './storage';

  /** R2: https://<account-id>.r2.cloudflarestorage.com */
  @ValidateIf((o: EnvironmentVariables) => o.STORAGE_DRIVER === 's3')
  @IsUrl({ require_tld: false })
  S3_ENDPOINT?: string;

  /** R2 uses "auto". */
  @ValidateIf((o: EnvironmentVariables) => o.STORAGE_DRIVER === 's3')
  @IsString()
  @IsNotEmpty()
  S3_REGION: string = 'auto';

  @ValidateIf((o: EnvironmentVariables) => o.STORAGE_DRIVER === 's3')
  @IsString()
  @IsNotEmpty()
  S3_BUCKET?: string;

  @ValidateIf((o: EnvironmentVariables) => o.STORAGE_DRIVER === 's3')
  @IsString()
  @IsNotEmpty()
  S3_ACCESS_KEY_ID?: string;

  /** A secret: set it as a Render environment variable, never commit it. */
  @ValidateIf((o: EnvironmentVariables) => o.STORAGE_DRIVER === 's3')
  @IsString()
  @IsNotEmpty()
  S3_SECRET_ACCESS_KEY?: string;

  // ── E-mail ──
  /** "console" prints e-mails to the log (development only; refused in production). "resend" sends through Resend. */
  @IsEnum(['console', 'resend'])
  MAIL_DRIVER: 'console' | 'resend' = 'console';

  /** Must be on a domain verified in Resend, e.g. "Skilconomy <no-reply@skilconomy.com>". */
  @IsString()
  @IsNotEmpty()
  MAIL_FROM: string = 'Skilconomy <no-reply@skilconomy.local>';

  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsString()
  MAIL_REPLY_TO?: string;

  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsString()
  RESEND_API_KEY?: string;

  /** Turn the background sender off (it is always off in tests). Useful to run API-only instances. */
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  MAIL_WORKER_ENABLED: boolean = true;

  @Type(() => Number)
  @IsInt()
  @Min(1000)
  MAIL_POLL_INTERVAL_MS: number = 5000;

  /**
   * Staging safety net: when set, EVERY e-mail goes to this one address instead of the real recipient
   * (the subject shows who it was meant for), so test data can never e-mail a real person.
   */
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsString()
  MAIL_REDIRECT_TO?: string;

  // ── Error monitoring (Sentry). Leave SENTRY_DSN empty to switch it off. ──
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsUrl({ require_tld: false })
  SENTRY_DSN?: string;

  /** Defaults to NODE_ENV; set "staging" on the staging service so the two are separated in Sentry. */
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsString()
  SENTRY_ENVIRONMENT?: string;

  /** Defaults to Render's RENDER_GIT_COMMIT. */
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @IsString()
  SENTRY_RELEASE?: string;
}

export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
  const validated = plainToInstance(EnvironmentVariables, config, {
    exposeDefaultValues: true,
  });
  const errors = validateSync(validated, { skipMissingProperties: false });

  if (errors.length > 0) {
    const lines = errors.map(
      (e) => ` - ${e.property}: ${Object.values(e.constraints ?? {}).join(', ')}`,
    );
    throw new Error(`Invalid environment configuration:\n${lines.join('\n')}`);
  }
  return validated;
}
