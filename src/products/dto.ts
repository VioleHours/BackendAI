import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @IsString() @IsNotEmpty()
  name!: string;

  @IsString() @IsNotEmpty()
  productType!: string;

  @IsString() @IsNotEmpty()
  animeCategory!: string;

  @IsInt() @Min(0)
  quantity!: number;

  @IsString() @IsNotEmpty()
  locationId!: string;

  @IsOptional() @IsString()
  size?: string;

  @IsOptional() @IsBoolean()
  isBroken?: boolean;

  @IsOptional() @IsString()
  photoUrl?: string;

  @IsOptional() @IsString()
  description?: string;
}

export class UpdateProductDto {
  @IsOptional() @IsString()
  name?: string;

  @IsOptional() @IsString()
  productType?: string;

  @IsOptional() @IsString()
  animeCategory?: string;

  @IsOptional() @IsInt() @Min(0)
  quantity?: number;

  @IsOptional() @IsString()
  locationId?: string;

  @IsOptional() @IsString()
  size?: string;

  @IsOptional() @IsBoolean()
  isBroken?: boolean;

  @IsOptional() @IsString()
  photoUrl?: string;

  @IsOptional() @IsString()
  description?: string;
}

export class SetStockDto {
  @IsInt() @Min(0)
  quantity!: number;
}

export class DeltaStockDto {
  @IsInt()
  delta!: number; 
}
