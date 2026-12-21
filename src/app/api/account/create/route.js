import connectDB from '@/config/database';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    await connectDB();

    const usersCount = await User.countDocuments();

    if (usersCount >= 10) {
      return Response.json(
        {
          message:
            'User registration limit reached. By now, no more users can be created.',
        },
        { status: 403 },
      );
    }

    const {
      email = '',
      username = '',
      firstName = '',
      lastName = '',
      password = '',
    } = await req.json();

    if (
      typeof email !== 'string' ||
      typeof username !== 'string' ||
      typeof firstName !== 'string' ||
      typeof lastName !== 'string' ||
      typeof password !== 'string'
    ) {
      return Response.json(
        { message: 'Invalid registration data.' },
        { status: 400 },
      );
    }

    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();
    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedPassword = password.trim();

    // basic mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // letters, numbers, -, _
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    // letters, ', space, -
    const namesRegex = /^[\p{L}' -]+$/u;
    // 1 min, 1 mayus, 1 number, 1 special char
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/;

    // email validations

    const existingEmail = await User.findOne({
      email: trimmedEmail.toLowerCase(),
    });

    if (existingEmail) {
      return Response.json(
        { message: 'This email address is already registered.' },
        { status: 409 },
      );
    }

    if (!email || trimmedEmail.length === 0) {
      return Response.json(
        {
          message: 'Please enter an email address',
        },
        { status: 400 },
      );
    }

    if (trimmedEmail.length < 8) {
      return Response.json(
        {
          message: 'Please enter a valid email address.',
        },
        { status: 400 },
      );
    }

    if (trimmedEmail.length > 254) {
      return Response.json(
        {
          message: 'Your email cannot exceed 254 characters.',
        },
        { status: 400 },
      );
    }

    if (!emailRegex.test(email)) {
      return Response.json(
        {
          message: 'Please enter a valid email address.',
        },
        { status: 400 },
      );
    }

    // username validations

    const existingUsername = await User.findOne({
      username: trimmedEmail.toLowerCase(),
    });

    if (existingUsername) {
      return Response.json(
        { message: 'This username is already registered.' },
        { status: 409 },
      );
    }

    if (!username || trimmedUsername.length === 0) {
      return Response.json(
        {
          message: 'Please enter a username.',
        },
        { status: 400 },
      );
    }

    if (trimmedUsername.length < 3) {
      return Response.json(
        {
          message: 'Your username must be at least 3 characters long.',
        },
        { status: 400 },
      );
    }

    if (trimmedUsername.length > 20) {
      return Response.json(
        {
          message: 'Your username cannot exceed 20 characters.',
        },
        { status: 400 },
      );
    }

    if (!usernameRegex.test(trimmedUsername)) {
      return Response.json(
        {
          message:
            'Your username can only contain letters, numbers, underscores, and hyphens.',
        },
        { status: 400 },
      );
    }

    // FirstName validations

    if (!firstName || trimmedFirstName.length === 0) {
      return Response.json(
        {
          message: 'Please enter your first name.',
        },
        { status: 400 },
      );
    }

    if (trimmedFirstName.length < 2) {
      return Response.json(
        {
          message: 'Your first name must be at least 2 characters long.',
        },
        { status: 400 },
      );
    }

    if (trimmedFirstName.length > 20) {
      return Response.json(
        {
          message: 'Your first name cannot exceed 20 characters.',
        },
        { status: 400 },
      );
    }

    if (!namesRegex.test(trimmedFirstName)) {
      return Response.json(
        {
          message:
            'Your first name can only contain letters, numbers, underscores, and hyphens.',
        },
        { status: 400 },
      );
    }

    // LastName validations

    if (trimmedLastName.length > 20) {
      return Response.json(
        {
          message: 'Your last name cannot exceed 20 characters.',
        },
        { status: 400 },
      );
    }

    if (trimmedLastName.length >= 1 && !namesRegex.test(trimmedLastName)) {
      console.log(trimmedLastName);
      return Response.json(
        {
          message:
            'Your last name can only contain letters, numbers, underscores and hyphens.',
        },
        { status: 400 },
      );
    }

    // Password validations

    if (!password || trimmedPassword.length === 0) {
      return Response.json(
        {
          message: 'Please enter a password.',
        },
        { status: 400 },
      );
    }

    if (trimmedPassword.length < 12) {
      return Response.json(
        {
          message: 'Your password must be at least 12 characters long.',
        },
        { status: 400 },
      );
    }

    if (trimmedPassword.length > 128) {
      return Response.json(
        {
          message: 'Your password cannot exceed 128 characters.',
        },
        { status: 400 },
      );
    }

    if (!passwordRegex.test(trimmedPassword)) {
      return Response.json(
        {
          message:
            'Your password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
        },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = crypto.randomBytes(32).toString('hex');

    // token expires in one hour
    const newUser = await User.create({
      email,
      username,
      firstName,
      lastName,
      password: hashedPassword,
      emailVerified: false,
      verificationToken,
      verificationTokenExpires: new Date(Date.now() + 1000 * 60 * 60),
    });

    await resend.emails.send({
      from: 'Boards <noreply@mail.boards-now.com>',
      to: email,
      subject: 'BOARDS-NOW: Verify your account',
      html: `
        <h2>Welcome to Boards-now!</h2>
        <p>Thank you for creating an account. To get started, please verify your email address by clicking the link below:</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/email/verify?token=${verificationToken}">
          Verify your email address
        </a>
        <p>Once your email is verified, you'll be able to enjoy all the features available to registered members, including:</p>
        <ul>
          <li>Saving your games to continue later.</li>
          <li>Creating online rooms to play with friends.</li>
          <li>Accessing new and amazing features as they become available.</li>
        </ul>
        <p>If you didn't create this account, you can safely ignore this email.</p>
        <p>Best regards,<br>The Boards Team</p>
      `,
    });

    return Response.json(newUser, { status: 201 });
  } catch (error) {
    // check duplicated
    const mongoCode = error?.code || error?.cause?.code;

    if (mongoCode === 11000) {
      const duplicatedField = Object.keys(
        error?.keyPattern || error?.cause?.keyPattern || {},
      )[0];

      return Response.json(
        {
          message: `${duplicatedField} is already in use.`,
        },
        { status: 409 },
      );
    }

    return Response.json(
      {
        message: `Error ${error.status}: ${error.message}`,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
