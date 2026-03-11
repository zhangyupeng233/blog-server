import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';

@Injectable()
export class LikeService {
  constructor(private readonly prisma: PrismaService) {}

  async like(articleId: number, user: CurrentUserPayload) {
    const article = await this.prisma.article.findFirst({
      where: { id: articleId, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
    }
    await this.prisma.like.upsert({
      where: {
        userId_articleId: { userId: user.id, articleId },
      },
      create: { userId: user.id, articleId },
      update: {},
    });
    return { message: '点赞成功' };
  }

  async unlike(articleId: number, user: CurrentUserPayload) {
    const article = await this.prisma.article.findFirst({
      where: { id: articleId, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
    }
    await this.prisma.like.deleteMany({
      where: { userId: user.id, articleId },
    });
    return { message: '已取消点赞' };
  }
}
