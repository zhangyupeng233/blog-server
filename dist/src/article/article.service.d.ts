import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class ArticleService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    findAll(page?: number, limit?: number): Promise<{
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
    findOne(id: number): Promise<{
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
    update(id: number, user: CurrentUserPayload, dto: UpdateArticleDto): Promise<{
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
    remove(id: number, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
}
