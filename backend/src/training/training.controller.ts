import { Body, Controller, Get, Header, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public, ReqCtx, SkipCsrf } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { ApplicationsService } from './applications.service.js';
import {
  ApplicationReceiptDto, ApplicationStatusDto, ApplicationStatusRequestDto, CreateApplicationDto,
  ProgrammeDetailDto, ProgrammeSummaryDto,
} from './dto/training.dto.js';
import { ProgrammesService } from './programmes.service.js';

const CACHE = 'public, max-age=60, stale-while-revalidate=300';

@ApiTags('Training (public)')
@Public()
@Controller('training')
export class TrainingController {
  constructor(
    private readonly programmes: ProgrammesService,
    private readonly applications: ApplicationsService,
  ) {}

  @Get('programmes')
  @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Published programmes, each with the cohort to promote and its status (Open / Waitlist / Closed)' })
  @ApiEnvelopeResponse(ProgrammeSummaryDto, { isArray: true })
  list(): Promise<ProgrammeSummaryDto[]> {
    return this.programmes.list();
  }

  @Get('programmes/:slug')
  @Header('Cache-Control', CACHE)
  @ApiOperation({ summary: 'Programme detail with its cohorts and the application form definition' })
  @ApiParam({ name: 'slug', example: 'fullstack-web-development' })
  @ApiEnvelopeResponse(ProgrammeDetailDto)
  detail(@Param('slug') slug: string): Promise<ProgrammeDetailDto> {
    return this.programmes.getBySlug(slug);
  }

  @Post('applications')
  @SkipCsrf()
  @Throttle({ default: { limit: 10, ttl: 3_600_000 } })
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Apply to a cohort',
    description:
      'Creates an application (or a waitlisted one when the cohort is full) and e-mails a receipt with the reference. ' +
      'Answers are validated against the programme form. 409 APPLICATIONS_CLOSED if the cohort is not accepting applications.',
  })
  @ApiEnvelopeResponse(ApplicationReceiptDto, { status: HttpStatus.CREATED })
  apply(@Body() dto: CreateApplicationDto, @ReqCtx() ctx: RequestContext): Promise<ApplicationReceiptDto> {
    return this.applications.submit(dto, ctx);
  }

  @Post('applications/status')
  @SkipCsrf()
  @Throttle({ default: { limit: 30, ttl: 3_600_000 } })
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Check an application status with the reference and e-mail (POST so e-mail never lands in URLs or logs)' })
  @ApiEnvelopeResponse(ApplicationStatusDto)
  status(@Body() dto: ApplicationStatusRequestDto): Promise<ApplicationStatusDto> {
    return this.applications.status(dto);
  }
}
