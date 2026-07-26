import { IsNumber, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSnapshotDto {
  @ApiProperty()
  @IsNumber()
  heartRate: number;

  @ApiProperty()
  @IsNumber()
  steps: number;

  @ApiProperty()
  @IsNumber()
  sleepMinutes: number;

  @ApiProperty()
  @IsDateString()
  timestamp: string;
}

export class BatchCreateSnapshotDto {
  @ApiProperty({ type: [CreateSnapshotDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSnapshotDto)
  snapshots: CreateSnapshotDto[];
}
