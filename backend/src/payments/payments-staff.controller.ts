import { Controller, Get, Param, ParseUUIDPipe, Query, Res } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiProduces, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, Permissions, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { PERMISSIONS } from '../auth/permissions.js';
import type { Paginated } from '../common/dto/paginated.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { PaymentDetailDto, PaymentListQueryDto, PaymentSummaryDto } from './dto/payments.dto.js';
import { PaymentsStaffService } from './payments-staff.service.js';

@ApiTags('Payments (staff)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STAFF)
@Permissions(PERMISSIONS.PAYMENTS_READ)
@Controller('payments')
export class PaymentsStaffController {
  constructor(private readonly payments: PaymentsStaffService) {}

  @Get()
  @ApiOperation({ summary: 'Payments queue (oldest first). Filter by status, cohort or search.' })
  @ApiEnvelopeResponse(PaymentSummaryDto, { paginated: true })
  list(@Query() query: PaymentListQueryDto): Promise<Paginated<PaymentSummaryDto>> {
    return this.payments.list(query);
  }

  @Get('proofs/:proofId/file')
  @ApiOperation({ summary: 'Download a proof file (private, audited)' })
  @ApiProduces('image/jpeg', 'image/png', 'application/pdf')
  async file(
    @Param('proofId', new ParseUUIDPipe()) proofId: string,
    @CurrentUser() actor: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { stream, fileName, mimeType } = await this.payments.openProof(proofId, actor, ctx);
    res.set({
      'Content-Type': mimeType,
      'Content-Disposition': `inline; filename="${fileName.replace(/"/g, '')}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    return stream;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Payment detail with proof history' })
  @ApiEnvelopeResponse(PaymentDetailDto)
  get(@Param('id', new ParseUUIDPipe()) id: string): Promise<PaymentDetailDto> {
    return this.payments.get(id);
  }
}
