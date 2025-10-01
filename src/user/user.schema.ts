// Import necessary modules and decorators from Mongoose and bcrypt
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Query } from 'mongoose';
import * as bcrypt from 'bcrypt';

// Define the User schema interface extending Mongoose Document
export interface UserDocument extends Document {
  email: string;
  password: string;
  role: string;
  comparePassword(candidate: string): Promise<boolean>;
}

@Schema({ timestamps: true, versionKey: false })  // Disable versioning and enable timestamps
export class User {
  @Prop({ 
    required: true, 
    unique: true,
    index: true,
    lowercase: true,
    trim: true, 
  })  // Ensure email is unique, indexed, lowercase, and trimmed
  email: string;

  @Prop({ 
    required: true, 
    minlength: 8,
    select: false,  // Exclude password from queries by default
  })  // Ensure password is at least 8 characters long
  password: string;

  @Prop({ 
    default: 'user',  // Default role is 'user'
    enum: ['user', 'admin'],  // Only allow 'user' or 'admin' roles
  })  // Define user roles with a default value
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Pre-save hook to hash the password
UserSchema.pre<UserDocument>('save', async function () {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12);  // Hash the password before saving
  }
});

// Pre-update hook to hash the password if it is being updated
UserSchema.pre('findOneAndUpdate', async function () {
  const update: any = this.getUpdate();
  const plainPwd =
    update?.password ??                      // direct update
    update?.$set?.password;                 // $set wrapper

  if (plainPwd) {
    const hashed = await bcrypt.hash(plainPwd, 12);
    if (update.password) update.password = hashed;
    if (update.$set)     update.$set.password = hashed;
  }
});

// Method to compare provided password with the stored hashed password
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);  // Compare the candidate password with the stored hash
}