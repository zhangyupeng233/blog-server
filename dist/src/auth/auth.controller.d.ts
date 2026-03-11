import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        userId: number;
        username: string;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        userId: number;
        username: string;
    }>;
    logout(): {
        message: string;
    };
}
