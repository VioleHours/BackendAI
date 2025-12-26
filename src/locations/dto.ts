import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { LocationType } from '@prisma/client';

export class CreateLocationDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEnum(LocationType)
  type!: LocationType;
}

export class UpdateLocationDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
}
