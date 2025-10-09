import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

// Extend the Express Request type to include the user property
declare global {
  namespace Express {
    interface Request {
      // user?: User
    }
  }
}
