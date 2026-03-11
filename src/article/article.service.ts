import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';

@Injectable()
export class ArticleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: CurrentUserPayload, dto: CreateArticleDto) {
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

  async findOne(id: number) {
    const article = await this.prisma.article.findFirst({
      where: { id, deletedAt: null },
      include: {
        author: { select: { id: true, username: true } },
        _count: { select: { comments: true, likes: true } },
      },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
    }
    return article;
  }

  async update(id: number, user: CurrentUserPayload, dto: UpdateArticleDto) {
    const article = await this.prisma.article.findFirst({
      where: { id, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
    }
    if (article.authorId !== user.id) {
      throw new ForbiddenException('只能修改自己的文章');
    }
    return this.prisma.article.update({
      where: { id },
      data: dto,
      include: { author: { select: { id: true, username: true } } },
    });
  }

  async remove(id: number, user: CurrentUserPayload) {
    const article = await this.prisma.article.findFirst({
      where: { id, deletedAt: null },
    });
    if (!article) {
      throw new NotFoundException('文章不存在');
    }
    if (article.authorId !== user.id) {
      throw new ForbiddenException('只能删除自己的文章');
    }
    await this.prisma.article.delete({ where: { id } });
    return { message: '删除成功' };
  }
}
