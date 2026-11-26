import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Query } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import {
  ConsultationDto, LeadDetailDto, LeadListQueryDto, LeadSummaryDto, UpdateConsultationDto, UpdateLeadDto,
} from './dto/leads.dto.js';
import { LeadsService } from './leads.service.js';

@ApiTags('Leads (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Controller()
export class LeadsController {
  constructor(private readonly leads: LeadsService) {}

  @Get('leads')
  @Permissions(PERMISSIONS.LEADS_READ)
  @ApiOperation({ summary: 'List and filter leads (newest first)' })
  @ApiEnvelopeResponse(LeadSummaryDto, { paginated: true })
  list(@Query() query: LeadListQueryDto): Promise<Paginated<LeadSummaryDto>> {
    return this.leads.list(query);
  }

  @Get('leads/:id')
  @Permissions(PERMISSIONS.LEADS_READ)
  @ApiOperation({ summary: 'Lead detail with message, notes and consultations' })
  @ApiEnvelopeResponse(LeadDetailDto)
  get(@Param('id', new ParseUUIDPipe()) id: string): Promise<LeadDetailDto> {
    return this.leads.get(id);
  }

  @Patch('leads/:id')
  @Permissions(PERMISSIONS.LEADS_WRITE)
  @ApiOperation({ summary: 'Assign, change stage or add notes', description: 'Every change is written to the audit log.' })
  @ApiEnvelopeResponse(LeadDetailDto)
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateLeadDto,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<LeadDetailDto> {
    return this.leads.update(id, dto, actor, ctx);
  }

  @Patch('consultations/:id')
  @Permissions(PERMISSIONS.CONSULTATIONS_WRITE)
  @ApiOperation({ summary: 'Schedule, complete or cancel a consultation' })
  @ApiEnvelopeResponse(ConsultationDto)
  updateConsultation(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateConsultationDto,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<ConsultationDto> {
    return this.leads.updateConsultation(id, dto, actor, ctx);
  }
}
