import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';

export enum IntegrationProvider {
  GARMIN = 'garmin',
  FITBIT = 'fitbit',
  WHOOP = 'whoop',
  OURA = 'oura',
  STRAVA = 'strava',
  POLAR = 'polar',
}

export class ConnectIntegrationDto {
  @ApiProperty({ enum: IntegrationProvider })
  @IsEnum(IntegrationProvider)
  provider: IntegrationProvider;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  redirectUri?: string;
}

export class IntegrationResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  userId: string;

  @ApiProperty({ enum: IntegrationProvider })
  provider: string;

  @ApiProperty()
  status: string;

  @ApiProperty({ required: false })
  lastSyncAt?: Date;
}
