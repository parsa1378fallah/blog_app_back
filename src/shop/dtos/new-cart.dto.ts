import { IsNotEmpty, IsString } from 'class-validator';

export class NewCartDto {
  @IsString()
  @IsNotEmpty()
  product: string;
}
