import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { Response } from 'express';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signUp(createUserDto: CreateUserDto): Promise<{
        id: number;
        email: string;
        name: string | null;
        balance: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(loginUserDto: LoginUserDto, response: Response): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            name: string | null;
            balance: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    logout(response: Response): Promise<{
        message: string;
    }>;
}
