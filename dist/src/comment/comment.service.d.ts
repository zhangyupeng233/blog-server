import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class CommentService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(articleId: number, user: CurrentUserPayload, dto: CreateCommentDto): Promise<{
        user: {
            username: string;
            id: number;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        articleId: number;
        userId: number;
    }>;
    findByArticle(articleId: number, page?: number, limit?: number): Promise<{
        items: ({
            user: {
                username: string;
                id: number;
            };
        } & {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            content: string;
            articleId: number;
            userId: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
