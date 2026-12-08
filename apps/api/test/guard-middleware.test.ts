// Request guards (security review 2026-12-08): which address counts as the visitor's, and the public survey limit.
import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it } from 'vitest';
import { clientAddress, surveyAnswerLimit } from '../src/common/guard-middleware.js';
import { ApiExceptionFilter } from '../src/common/api-error.js';

const req = (headers: Record<string, string>, extra: Partial<Request> = {}) =>
  ({ headers, socket: { remoteAddress: '172.18.0.9' }, method: 'POST', path: '/', ...extra }) as unknown as Request;

describe('the visitor\'s address', () => {
  it('is the right-most public address that Cloudflare added, whatever the visitor sends', () => {
    expect(clientAddress(req({ 'x-forwarded-for': '49.37.10.20, 172.18.0.7' }))).toBe('49.37.10.20');
    expect(clientAddress(req({ 'x-forwarded-for': '203.0.113.5, 198.51.100.1, 49.37.10.20, 172.18.0.7, 127.0.0.1' }))).toBe('49.37.10.20');
    // A made-up CF-Connecting-IP no longer changes anything.
    expect(clientAddress(req({ 'cf-connecting-ip': '1.2.3.4', 'x-forwarded-for': '49.37.10.20, 172.18.0.7' }))).toBe('49.37.10.20');
    expect(clientAddress(req({ 'x-forwarded-for': '2401:4900::1, 172.18.0.7' }))).toBe('2401:4900::1');
  });

  it('falls back to the last hop or the socket on a local copy', () => {
    expect(clientAddress(req({ 'x-forwarded-for': '::1' }))).toBe('::1');
    expect(clientAddress(req({}))).toBe('172.18.0.9');
  });
});

describe('public survey answers', () => {
  it('allow a class at once from one network, then refuse more in the same minute', () => {
    const path = '/api/v1/public/surveys/qa-token-limit/answers';
    let passed = 0, refused = 0;
    for (let i = 0; i < 65; i++) {
      const res = { status: () => ({ json: () => { refused++; } }) } as unknown as Response;
      surveyAnswerLimit(req({ 'x-forwarded-for': '49.37.10.21' }, { path }), res, (() => { passed++; }) as NextFunction);
    }
    expect(passed).toBe(60);
    expect(refused).toBe(5);
    // Another network, or another survey, is counted separately.
    let other = 0;
    surveyAnswerLimit(req({ 'x-forwarded-for': '49.37.10.22' }, { path }), {} as Response, (() => { other++; }) as NextFunction);
    surveyAnswerLimit(req({ 'x-forwarded-for': '49.37.10.21' }, { path: '/api/v1/public/surveys/other/answers' }), {} as Response, (() => { other++; }) as NextFunction);
    expect(other).toBe(2);
  });
});

describe('plain error answers', () => {
  const answer = (exception: unknown) => {
    let sent: { status?: number; body?: { code: string; message: string } } = {};
    const res = { status: (status: number) => ({ json: (body: { code: string; message: string }) => { sent = { status, body }; } }) };
    new ApiExceptionFilter().catch(exception, { switchToHttp: () => ({ getResponse: () => res }) } as never);
    return sent;
  };

  it('gives 413 and 400 for refused bodies and null characters, never 500', () => {
    expect(answer(Object.assign(new Error('request entity too large'), { status: 413, type: 'entity.too.large' }))).toMatchObject({ status: 413, body: { code: 'too_large' } });
    expect(answer(Object.assign(new Error('Unexpected end of JSON input'), { status: 400, type: 'entity.parse.failed' }))).toMatchObject({ status: 400, body: { code: 'invalid_request' } });
    expect(answer(new Error('invalid byte sequence for encoding "UTF8": 0x00'))).toMatchObject({ status: 400, body: { code: 'invalid_text' } });
  });
});
