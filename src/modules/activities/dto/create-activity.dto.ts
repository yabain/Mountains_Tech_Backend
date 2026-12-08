import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateActivityDto {
  @ApiProperty({ example: 'Atelier développement web' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiPropertyOptional({
    example: 'atelier-developpement-web',
    description: 'Slug URL - généré automatiquement si non fourni',
  })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 'Un résumé court de l\'activité' })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiPropertyOptional({ example: 'Description longue détaillée de l\'activité' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'https://cdn.example/cover.webp' })
  @IsOptional()
  @IsUrl({ require_tld: false, protocols: ['http', 'https'], require_protocol: true })
  coverUrl?: string;

  @ApiPropertyOptional({ example: 'https://cdn.example/image.webp', description: 'Alias/fallback de coverUrl' })
  @IsOptional()
  @IsUrl({ require_tld: false, protocols: ['http', 'https'], require_protocol: true })
  imageUrl?: string;

  @ApiPropertyOptional({ example: 'FORMATION' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 'Bafoussam, Cameroun' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: '15 oct. 2026', description: 'Date affichée (string libre)' })
  @IsOptional()
  @IsString()
  date?: string;

  @ApiPropertyOptional({ example: 'Mountains Tech' })
  @IsOptional()
  @IsString()
  publisherName?: string;

  @ApiPropertyOptional({ example: 'https://cdn.example/mt-logo.webp' })
  @IsOptional()
  @IsUrl({ require_tld: false, protocols: ['http', 'https'], require_protocol: true })
  publisherImage?: string;

  @ApiPropertyOptional({
    enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
    default: 'DRAFT',
  })
  @IsOptional()
  @IsIn(['DRAFT', 'PUBLISHED', 'ARCHIVED'])
  status?: string = 'DRAFT';
}
