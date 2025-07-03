import { IsOptional, IsString } from 'class-validator';

export class UpdatePenDto {
  @IsOptional()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  code_html: string;

  @IsOptional()
  @IsString()
  code_css: string;

  @IsOptional()
  @IsString()
  code_js: string;
}
