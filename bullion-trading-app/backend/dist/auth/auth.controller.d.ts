import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { Response } from 'express';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signUp(createUserDto: CreateUserDto): Promise<{
        name: string | null;
        id: number;
        email: string;
        balance: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(loginUserDto: LoginUserDto, response: Response): Promise<{
        message: string;
        user: {
            name: string | null;
            id: number;
            email: string;
            balance: number;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    logout(response: Response): Promise<{
        message: string;
    }>;
}
