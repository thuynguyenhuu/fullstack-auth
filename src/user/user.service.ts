import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    ) {}

    async register(dto: CreateUserDto): Promise<UserResponseDto> {
        if (await this.userModel.exists({ email: dto.email })) {
            throw new ConflictException('E-mail already in use');
        }

        const user = await this.userModel.create(dto);

        // Convert the Mongoose document into a plain object, then into the DTO
        return plainToInstance(
            UserResponseDto,
            user.toObject(),           // strips Mongoose methods & symbols
            { excludeExtraneousValues: true },  // honors @Expose()/@Exclude()
        );
    }
}