import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(articleId: number, user: CurrentUserPayload, dto: CreateCommentDto) {
    const article = await this.prisma.article.findFirst({
      where: { id: articleId, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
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

  async findByArticle(articleId: number, page = 1, limit = 10) {
    const article = await this.prisma.article.findFirst({
      where: { id: articleId, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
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
}
