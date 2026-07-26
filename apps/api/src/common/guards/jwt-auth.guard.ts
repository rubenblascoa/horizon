import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // Dummy implementation for the guard, assuming real auth gets implemented later
    request.user = { id: 'mock-user-id' };
    return true;
  }
}
