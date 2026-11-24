import {
  ArgumentsHost,
  HttpStatus,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Prisma } from "../../generated/prisma/client.js";
import {
  AppException,
  ValidationException,
} from "../exceptions/app.exception.js";
import { AllExceptionsFilter } from "./all-exceptions.filter.js";

function run(exception: unknown, url = "/api/v1/things?secret=1") {
  const json = vi.fn();
  const status = vi.fn((_code: number) => ({ json }));
  const req = {
    method: "GET",
    originalUrl: url,
    headers: { "x-request-id": "req-12345678" },
  };
  const res = { headersSent: false, status, json };
  const host = {
    getType: () => "http",
    switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
  } as unknown as ArgumentsHost;

  new AllExceptionsFilter().catch(exception, host);

  return {
    status: status.mock.calls[0]?.[0] as number,
    body: json.mock.calls[0]?.[0] as Record<string, any>,
  };
}

describe("AllExceptionsFilter", () => {
  beforeEach(() => {
    vi.spyOn(Logger.prototype, "error").mockImplementation(() => undefined);
    vi.spyOn(Logger.prototype, "debug").mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  it("formats AppException with its own code", () => {
    const { status, body } = run(
      new AppException(
        HttpStatus.CONFLICT,
        "ENROLLMENT_DUPLICATE",
        "Already enrolled",
      ),
    );
    expect(status).toBe(409);
    expect(body).toMatchObject({
      success: false,
      error: { code: "ENROLLMENT_DUPLICATE", message: "Already enrolled" },
      meta: { requestId: "req-12345678", path: "/api/v1/things" },
    });
  });

  it("strips the query string from meta.path", () => {
    expect(run(new NotFoundException()).body.meta.path).toBe("/api/v1/things");
  });

  it("maps built-in HttpExceptions to stable codes", () => {
    const { status, body } = run(new NotFoundException());
    expect(status).toBe(404);
    expect(body.error.code).toBe("NOT_FOUND");
  });

  it("returns per-field details for validation errors", () => {
    const { status, body } = run(
      new ValidationException([
        { field: "email", messages: ["email must be an email"] },
      ]),
    );
    expect(status).toBe(422);
    expect(body.error.code).toBe("VALIDATION_ERROR");
    expect(body.error.details).toEqual([
      { field: "email", messages: ["email must be an email"] },
    ]);
  });

  it("never leaks internals for unexpected errors", () => {
    const { status, body } = run(new Error("db password is hunter2"));
    expect(status).toBe(500);
    expect(body.error).toEqual({
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred",
    });
    expect(JSON.stringify(body)).not.toContain("hunter2");
  });

  it("maps Prisma unique-constraint errors to 409", () => {
    const error = new Prisma.PrismaClientKnownRequestError("Unique failed", {
      code: "P2002",
      clientVersion: "test",
      meta: { target: ["email"] },
    });
    const { status, body } = run(error);
    expect(status).toBe(409);
    expect(body.error.code).toBe("RESOURCE_ALREADY_EXISTS");
    expect(body.error.details).toEqual({ fields: ["email"] });
  });

  it("maps malformed JSON bodies to 400", () => {
    const { status, body } = run({ type: "entity.parse.failed", status: 400 });
    expect(status).toBe(400);
    expect(body.error.code).toBe("MALFORMED_JSON");
  });
});
