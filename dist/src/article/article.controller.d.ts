import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class ArticleController {
    private readonly articleService;
    constructor(articleService: ArticleService);
    create(user: CurrentUserPayload, dto: CreateArticleDto): Promise<{
        author: {
            username: string;
            id: number;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        content: string;
        deletedAt: Date | null;
        authorId: number;
    }>;
    findAll(page?: string, limit?: string): Promise<{
        items: ({
            _count: {
                comments: number;
                likes: number;
            };
            author: {
                username: string;
                id: number;
            };
        } & {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            content: string;
            deletedAt: Date | null;
            authorId: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<{
        _count: {
            comments: number;
            likes: number;
        };
        author: {
            username: string;
            id: number;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        content: string;
        deletedAt: Date | null;
        authorId: number;
    }>;
    update(id: string, user: CurrentUserPayload, dto: UpdateArticleDto): Promise<{
        author: {
            username: string;
            id: number;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        content: string;
        deletedAt: Date | null;
        authorId: number;
    }>;
    remove(id: string, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
}
