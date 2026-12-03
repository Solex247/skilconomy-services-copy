import {
  Body, Controller, Get, HttpCode, HttpStatus, Param, Post, UploadedFile, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { CurrentUser, ReqCtx, UserTypes } from '../auth/decorators/auth.decorators.js';
import type { RequestContext } from '../auth/decorators/auth.decorators.js';
import { ApiEnvelopeResponse } from '../common/swagger/api-envelope-response.decorator.js';
import { UserType } from '../generated/prisma/enums.js';
import { PROOF_MAX_BYTES } from '../storage/file-validation.js';
import { MyOrderDto, SubmitProofDto } from './dto/payments.dto.js';
import { StudentPaymentsService } from './student-payments.service.js';
import type { UploadedProof } from './student-payments.service.js';

@ApiTags('Payments (student)')
@ApiCookieAuth('access_token')
@UserTypes(UserType.STUDENT)
@Controller('me/orders')
export class StudentPaymentsController {
  constructor(private readonly payments: StudentPaymentsService) {}

  @Get()
  @ApiOperation({
    summary: 'My fee orders: amount, deadline, bank details, payment status and proof history',
    description: 'Use `reference` as the transfer narration. `bankDetails` is only present while the order is awaiting payment.',
  })
  @ApiEnvelopeResponse(MyOrderDto, { isArray: true })
  list(@CurrentUser() user: AuthenticatedUser): Promise<MyOrderDto[]> {
    return this.payments.listMine(user);
  }

  @Post(':reference/proof')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: PROOF_MAX_BYTES, files: 1, fields: 10 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object', required: ['file'],
      properties: {
        file: { type: 'string', format: 'binary', description: 'JPEG, PNG or PDF, max 5 MB' },
        payerName: { type: 'string' }, transferReference: { type: 'string' },
        transferDate: { type: 'string', format: 'date' }, note: { type: 'string' },
      },
    },
  })
  @ApiOperation({
    summary: 'Upload proof of your bank transfer',
    description:
      'Moves the payment to PROOF_SUBMITTED for Finance to verify (this never confirms payment by itself). ' +
      'After a rejection you may upload again, up to 3 proofs per order, while the order has not expired. ' +
      'Errors: 409 ORDER_EXPIRED, PROOF_PENDING_REVIEW, ORDER_ALREADY_PAID, PROOF_ATTEMPTS_EXCEEDED; 413 file too large; 422 wrong file type.',
  })
  @ApiEnvelopeResponse(MyOrderDto, { status: HttpStatus.CREATED })
  submitProof(
    @Param('reference') reference: string,
    @UploadedFile() file: UploadedProof | undefined,
    @Body() dto: SubmitProofDto,
    @CurrentUser() user: AuthenticatedUser,
    @ReqCtx() ctx: RequestContext,
  ): Promise<MyOrderDto> {
    return this.payments.submitProof(user, reference.toUpperCase(), file, dto, ctx);
  }
}
