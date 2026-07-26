import { Controller, All, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { authConfig } from './auth.config';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('api/v1/auth')
export class AuthController {
  @All('*')
  async handleAuth(@Req() req: Request, @Res() res: Response) {
    return authConfig.handler(req, res);
  }
}
