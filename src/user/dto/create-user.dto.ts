import { IsEmail, IsString, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({
        example: 'user@example.com',
        description: 'Unique e-mail address',
        format: 'email',
    })
    @IsEmail()
    @Transform(({ value }) => value.trim().toLowerCase())
    readonly email: string;

    @ApiProperty({
        example: 'strongPassword123',
        minLength: 8,
        writeOnly: true,
        description: 'Plain-text password (min 8 characters)',
    })
    @IsString()
    @MinLength(8)
    readonly password: string;
}
// This DTO defines the structure for creating a new user.
// It includes validation rules for the email and password fields.
// The email is transformed to be lowercase and trimmed, ensuring consistency.
// The password must be a minimum of 8 characters and is marked as write-only to prevent
// it from being exposed in responses. The `ApiProperty` decorator is used for Swagger documentation.