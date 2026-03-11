import { PrismaService } from '../prisma/prisma.service';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class LikeService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    like(articleId: number, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
    unlike(articleId: number, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
}
