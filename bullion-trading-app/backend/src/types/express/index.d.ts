import { User } from '../../users/entities/user.entity';

declare global {
  namespace Express {
    interface User {
      id: number;
      username: string;
      // add your user properties
    }
  }
}
