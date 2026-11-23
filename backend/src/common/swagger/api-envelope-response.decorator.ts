import { applyDecorators, HttpStatus } from '@nestjs/common';
import type { Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { SuccessEnvelopeDto } from '../dto/api-envelope.dto.js';

interface EnvelopeOptions {
  status?: HttpStatus;
  description?: string;
  /** data is an array of `model` */
  isArray?: boolean;
  /** data is an array of `model` and meta.pagination is present */
  paginated?: boolean;
}

/** Documents a response as { success, data: <model>, meta } in Swagger. */
export function ApiEnvelopeResponse<TModel extends Type<unknown>>(
  model: TModel,
  options: EnvelopeOptions = {},
) {
  const { status = HttpStatus.OK, description, isArray = false, paginated = false } = options;
  const item = { $ref: getSchemaPath(model) };
  const data = isArray || paginated ? { type: 'array', items: item } : item;

  return applyDecorators(
    ApiExtraModels(SuccessEnvelopeDto, model),
    ApiResponse({
      status,
      description,
      schema: {
        allOf: [
          { $ref: getSchemaPath(SuccessEnvelopeDto) },
          { type: 'object', properties: { data } },
        ],
      },
    }),
  );
}
