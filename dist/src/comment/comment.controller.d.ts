import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class CommentController {
    private readonly commentService;
    constructor(commentService: CommentService);
    create(articleId: string, user: CurrentUserPayload, dto: CreateCommentDto): Promise<{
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
    findByArticle(articleId: string, page?: string, limit?: string): Promise<{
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
