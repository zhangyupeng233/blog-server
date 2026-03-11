import { IsString, MinLength } from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @MinLength(1, { message: '标题不能为空' })
  title: string;

  @IsString()
  @MinLength(1, { message: '内容不能为空' })
  content: string;
}
