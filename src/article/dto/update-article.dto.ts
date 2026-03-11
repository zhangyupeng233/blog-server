import { IsString, MinLength, IsOptional } from 'class-validator';

export class UpdateArticleDto {
  @IsOptional()
  @IsString()
  @MinLength(1, { message: '标题不能为空' })
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(1, { message: '内容不能为空' })
  content?: string;
}
