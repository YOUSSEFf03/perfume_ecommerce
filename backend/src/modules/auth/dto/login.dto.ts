import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@quickchic.example' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'change-me-please' })
  @IsString()
  @MinLength(8)
  password: string;
}
