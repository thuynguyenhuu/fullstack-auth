// src/user/dto/user-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserResponseDto {
  @ApiProperty({ example: 'user@example.com' })
  @Expose()
  readonly email: string;

  @ApiProperty({ example: 'user', enum: ['user', 'admin'] })
  @Expose()
  readonly role: string;
}