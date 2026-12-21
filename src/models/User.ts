import { Schema, model, models } from 'mongoose';

export interface IUser {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  emailVerified: boolean;
  verificationToken: string | null;
  verificationTokenExpires: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      unique: [true, 'This email address is already registered.'],
      required: [true, 'Please enter an email address'],
      minlength: [8, 'Please enter a valid email address.'],
      maxlength: [254, 'Your email cannot exceed 254 characters.'],
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please enter a valid email address.',
      ],
      trim: true,
      lowercase: true,
    },
    username: {
      type: String,
      unique: [true, 'This username is already registered.'],
      required: [true, 'Please enter a username.'],
      minLength: [3, 'Your username must be at least 3 characters long.'],
      maxlength: [20, 'Your username cannot exceed 20 characters.'],
      match: [
        /^[a-zA-Z0-9_-]+$/,
        'Your username can only contain letters, numbers, underscores, and hyphens.',
      ],
      trim: true,
      lowercase: true,
    },
    firstName: {
      type: String,
      required: [true, 'Please enter your first name.'],
      minLength: [2, 'Your first name must be at least 2 characters long.'],
      maxlength: [20, 'Your first name cannot exceed 20 characters.'],
      match: [
        /^[\p{L}' -]+$/u,
        'Your first name can only contain letters, numbers, underscores, and hyphens.',
      ],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Please enter your last name.'],
      maxlength: [20, 'Your last name cannot exceed 20 characters.'],
      validate: {
        validator: (value: string) =>
          value.length === 0 || /^[\p{L}' -]+$/u.test(value),
        message:
          'Your last name can only contain letters, spaces, apostrophes and hyphens.',
      },
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please enter a password.'],
      select: false,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      default: null,
    },
    verificationTokenExpires: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const User = models.User || model<IUser>('User', UserSchema);

export default User;
