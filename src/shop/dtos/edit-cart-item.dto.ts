import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class EditCartItemDto {
  @IsNotEmpty()
  @IsString()
  cartItem: string;

  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  quantity: number;
}
