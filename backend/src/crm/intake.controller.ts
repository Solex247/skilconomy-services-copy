import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public, ReqCtx, SkipCsrf } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { CreateConsultationRequestDto, CreateServiceEnquiryDto, IntakeResultDto } from './dto/intake.dto.js';
import { IntakeService } from './intake.service.js';

// 10 submissions per hour per IP. Cloudflare Turnstile can be added later in front of these two routes.
const INTAKE_LIMIT = { default: { limit: 10, ttl: 3_600_000 } };

@ApiTags('Leads (public intake)')
@Public()
@SkipCsrf() // no login is involved, so there is nothing for a forged request to abuse
@Throttle(INTAKE_LIMIT)
@Controller()
export class IntakeController {
  constructor(private readonly intake: IntakeService) {}

  @Post('services/enquiries')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Request a service', description: 'Creates a CRM lead and alerts staff.' })
  @ApiEnvelopeResponse(IntakeResultDto, { status: HttpStatus.CREATED })
  enquire(@Body() dto: CreateServiceEnquiryDto, @ReqCtx() ctx: RequestContext): Promise<IntakeResultDto> {
    return this.intake.submitEnquiry(dto, ctx);
  }

  @Post('consultations')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Request a consultation', description: 'Creates a CRM lead with a consultation request.' })
  @ApiEnvelopeResponse(IntakeResultDto, { status: HttpStatus.CREATED })
  consult(@Body() dto: CreateConsultationRequestDto, @ReqCtx() ctx: RequestContext): Promise<IntakeResultDto> {
    return this.intake.requestConsultation(dto, ctx);
  }
}
