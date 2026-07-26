import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // RFC 7807 Problem Details
    const problemDetails = {
      type: 'about:blank',
      title: typeof message === 'string' ? message : (message as any).message || 'An error occurred',
      status,
      detail: typeof message === 'string' ? message : (message as any).error || 'No additional details',
      instance: request.url,
    };

    // Logging without stack leaks to client
    console.error(`[HttpExceptionFilter] ${request.method} ${request.url}`, exception);

    response.status(status).send(problemDetails);
  }
}
