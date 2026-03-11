"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ArticleService = class ArticleService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(user, dto) {
        return this.prisma.article.create({
            data: {
                title: dto.title,
                content: dto.content,
                authorId: user.id,
            },
            include: { author: { select: { id: true, username: true } } },
        });
    }
    async findAll(page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
            this.prisma.article.findMany({
                where: { deletedAt: null },
                skip,
                take: Math.min(limit, 100),
                orderBy: { createdAt: 'desc' },
                include: {
                    author: { select: { id: true, username: true } },
                    _count: { select: { comments: true, likes: true } },
                },
            }),
            this.prisma.article.count({ where: { deletedAt: null } }),
        ]);
        return { items, total, page, limit };
    }
    async findOne(id) {
        const article = await this.prisma.article.findFirst({
            where: { id, deletedAt: null },
            include: {
                author: { select: { id: true, username: true } },
                _count: { select: { comments: true, likes: true } },
            },
        });
        if (!article) {
            throw new common_1.NotFoundException('文章不存在');
        }
        return article;
    }
    async update(id, user, dto) {
        const article = await this.prisma.article.findFirst({
            where: { id, deletedAt: null },
        });
        if (!article) {
            throw new common_1.NotFoundException('文章不存在');
        }
        if (article.authorId !== user.id) {
            throw new common_1.ForbiddenException('只能修改自己的文章');
        }
        return this.prisma.article.update({
            where: { id },
            data: dto,
            include: { author: { select: { id: true, username: true } } },
        });
    }
    async remove(id, user) {
        const article = await this.prisma.article.findFirst({
            where: { id, deletedAt: null },
        });
        if (!article) {
            throw new common_1.NotFoundException('文章不存在');
        }
        if (article.authorId !== user.id) {
            throw new common_1.ForbiddenException('只能删除自己的文章');
        }
        await this.prisma.article.delete({ where: { id } });
        return { message: '删除成功' };
    }
};
exports.ArticleService = ArticleService;
exports.ArticleService = ArticleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ArticleService);
//# sourceMappingURL=article.service.js.map