import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import type { ApiErrorBody } from '@yucampus/types';
import type { Response } from 'express';

/**
 * Academic years are stored as "2025-26" but written "2025–26" (en dash) everywhere people read them (QA 2026-11-23).
 * Full dates such as 2026-08-20 are left alone.
 */
export function yearsInText(text: string): string {
  return text.replace(/((?:19|20)d{2})-(d{2})(?![-d])/g, '$1–$2');
}

/** An error with a stable `code` for clients to branch on and a plain-English `message` to show. */
export function apiError(statusCode: number, code: string, message: string): HttpException {
  return new HttpException({ statusCode, code, message } satisfies ApiErrorBody, statusCode);
}

/** Makes every error response the same shape (ApiErrorBody) and keeps internals out of 500s. */
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('API');

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const body = this.toBody(exception);
    response.status(body.statusCode).json(body);
  }

  private toBody(exception: unknown): ApiErrorBody {
    // Body-parser refusals (too large, unreadable) are plain http-errors, not HttpExceptions (QA 2026-11-24).
    const status = (exception as { status?: unknown })?.status;
    const type = (exception as { type?: unknown })?.type;
    if (typeof status === 'number' && status >= 400 && status < 500 && typeof type === 'string' && type.startsWith('entity.')) {
      return status === 413
        ? { statusCode: 413, code: 'too_large', message: 'This is too large to send. Shorten it, or split an import into smaller files.' }
        : { statusCode: 400, code: 'invalid_request', message: 'The request could not be read. Please try again.' };
    }
    // Postgres refuses text with a null character; that is bad input, not a server fault.
    if (exception instanceof Error && /invalid byte sequence|\b22021\b|unsupported Unicode escape sequence|\\u0000/i.test(exception.message)) {
      return { statusCode: 400, code: 'invalid_text', message: 'Remove the invisible characters from the text and try again.' };
    }
    if (!(exception instanceof HttpException)) {
      this.logger.error(exception instanceof Error ? (exception.stack ?? exception.message) : String(exception));
      return { statusCode: 500, code: 'internal_error', message: 'Something went wrong. Please try again.' };
    }
    const statusCode = exception.getStatus();
    const body = exception.getResponse();
    if (typeof body === 'object' && body !== null && 'code' in body && 'message' in body) {
      return { statusCode, code: String(body.code), message: yearsInText(String(body.message)) };
    }
    // Framework answers ("Cannot GET /path", JSON parser text) get fixed plain wording, so nothing is echoed back.
    if (statusCode === 404) return { statusCode, code: 'not_found', message: 'We could not find that.' };
    if (statusCode === 400) return { statusCode, code: 'invalid_request', message: 'The request could not be read. Please try again.' };
    const message = typeof body === 'string' ? body : exception.message;
    return { statusCode, code: 'request_failed', message };
  }
}
