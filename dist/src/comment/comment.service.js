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
exports.CommentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommentService = class CommentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(articleId, user, dto) {
        const article = await this.prisma.article.findFirst({
            where: { id: articleId, deletedAt: null },
        });
        if (!article) {
            throw new common_1.NotFoundException('文章不存在');
        }
        return this.prisma.comment.create({
            data: {
                content: dto.content,
                articleId,
                userId: user.id,
            },
            include: {
                user: { select: { id: true, username: true } },
            },
        });
    }
    async findByArticle(articleId, page = 1, limit = 10) {
        const article = await this.prisma.article.findFirst({
            where: { id: articleId, deletedAt: null },
        });
        if (!article) {
            throw new common_1.NotFoundException('文章不存在');
        }
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
            this.prisma.comment.findMany({
                where: { articleId },
                skip,
                take: Math.min(limit, 100),
                orderBy: { createdAt: 'desc' },
                include: {
                    user: { select: { id: true, username: true } },
                },
            }),
            this.prisma.comment.count({ where: { articleId } }),
        ]);
        return { items, total, page, limit };
    }
};
exports.CommentService = CommentService;
exports.CommentService = CommentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommentService);
//# sourceMappingURL=comment.service.js.map