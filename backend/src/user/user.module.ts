import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { User, UserSchema } from './user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [MongooseModule],   // allow other feature modules to import the model
})
export class UserModule {}

// This module defines the User feature in the application.
// It imports the Mongoose module with the User schema, registers the UserController and UserService.
// The `exports` array allows other modules to use the User model, enabling shared access to user data.
// The UserController handles incoming requests related to users, while the UserService contains business logic for user operations.