import { Schema, model, models } from 'mongoose';

export interface IUser {
  email: string;
  username: string;
  firstname: string;
  lastname: string;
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
      required: [true, 'An email is required'],
      unique: [true, 'An account with this email has already been registered.'],
      trim: true,
      lowercase: true,
      maxlength: 50,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email'],
    },
    username: {
      type: String,
      required: [true, 'An user-name is required.'],
      unique: [
        true,
        'An account with this user-name has already been registered.',
      ],
      trim: true,
      lowercase: true,
      minLength: 3,
      maxlength: 20,
      match: [
        /^[a-zA-Z0-9_-]+$/,
        'Your user-name can only contain letters, numbers, underscores and hyphens',
      ],
    },
    firstname: {
      type: String,
      required: [true, 'A first name is required'],
      trim: true,
      minLength: 2,
      maxlength: 20,
      match: [
        /^[\p{L}' -]+$/u,
        'The first name can only contain letters, spaces, apostrophes and hyphens',
      ],
    },
    lastname: {
      type: String,
      required: false,
      trim: true,
      maxlength: 20,
      match: [
        /^[\p{L}' -]*$/u,
        'The second name can only contain letters, spaces, apostrophes and hyphens',
      ],
    },
    password: {
      type: String,
      required: true,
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
