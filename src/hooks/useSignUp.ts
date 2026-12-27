import { useAppDispatch, useAppSelector } from '@/state/hooks';
import { signUp } from '@/state/user/userSlice';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export const useSignUp = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const { loading } = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();

  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push('/user/account');
    }
  }, [session, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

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
    // min=8 max=50, 1 min, 1 mayus, 1 number, 1 special char
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/;

    // email validations

    if (!email || trimmedEmail.length === 0) {
      toast.warning('Warning', {
        description: 'Please enter an email address.',
      });
      return;
    }

    if (trimmedEmail.length < 8) {
      toast.warning('Warning', {
        description: 'Please enter a valid email address.',
      });
      return;
    }

    if (trimmedEmail.length > 254) {
      toast.warning('Warning', {
        description: 'Your email cannot exceed 254 characters.',
      });
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      toast.warning('Warning', {
        description: 'Please enter a valid email address.',
      });
      return;
    }

    // username validations

    if (!username || trimmedUsername.length === 0) {
      toast.warning('Warning', {
        description: 'Please enter a username.',
      });
      return;
    }

    if (trimmedUsername.length < 3) {
      toast.warning('Warning', {
        description: 'Your username must be at least 3 characters long.',
      });
      return;
    }

    if (trimmedUsername.length > 20) {
      toast.warning('Warning', {
        description: 'Your username cannot exceed 20 characters.',
      });
      return;
    }

    if (!usernameRegex.test(trimmedUsername)) {
      toast.warning('Warning', {
        description:
          'Your username can only contain letters, numbers, underscores, and hyphens.',
      });
      return;
    }

    // FirstName validations

    if (!firstName || trimmedFirstName.length === 0) {
      toast.warning('Warning', {
        description: 'Please enter your first name.',
      });
      return;
    }

    if (trimmedFirstName.length < 2) {
      toast.warning('Warning', {
        description: 'Your first name must be at least 2 characters long.',
      });
      return;
    }

    if (trimmedFirstName.length > 20) {
      toast.warning('Warning', {
        description: 'Your first name cannot exceed 20 characters.',
      });
      return;
    }

    if (!namesRegex.test(trimmedFirstName)) {
      toast.warning('Warning', {
        description:
          'Your first name can only contain letters, numbers, underscores, and hyphens.',
      });
      return;
    }

    // LaststName validations

    if (trimmedLastName.length > 20) {
      toast.warning('Warning', {
        description: 'Your last name cannot exceed 20 characters.',
      });
      return;
    }

    if (trimmedLastName.length >= 1 && !namesRegex.test(trimmedLastName)) {
      toast.warning('Warning', {
        description:
          'Your last name can only contain letters, numbers, underscores and hyphens.',
      });
      return;
    }

    // Password validations

    if (!password || trimmedPassword.length === 0) {
      toast.warning('Warning', {
        description: 'Please enter a password.',
      });
      return;
    }

    if (trimmedPassword.length < 12) {
      toast.warning('Warning', {
        description: 'Your password must be at least 12 characters long.',
      });
      return;
    }

    if (trimmedPassword.length > 128) {
      toast.warning('Warning', {
        description: 'Your password cannot exceed 128 characters.',
      });
      return;
    }

    if (!passwordRegex.test(trimmedPassword)) {
      toast.warning('Warning', {
        description:
          'Your password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
      });
      return;
    }

    // Repeat Password validation

    if (trimmedPassword !== repeatPassword) {
      toast.warning('Warning', {
        description:
          'The passwords do not match. Please make sure both passwords are identical.',
      });
      return;
    }

    const resultAction = await dispatch(
      signUp({
        email: trimmedEmail,
        username: trimmedUsername,
        firstName: trimmedFirstName,
        lastName: trimmedLastName,
        password: trimmedPassword,
      }),
    );

    if (signUp.fulfilled.match(resultAction)) {
      setEmail('');
      setUsername('');
      setFirstName('');
      setLastName('');
      setPassword('');
      router.push('/email/inbox');
    }
  };

  return {
    handleSubmit,
    email,
    username,
    firstName,
    lastName,
    password,
    repeatPassword,
    setEmail,
    setUsername,
    setFirstName,
    setLastName,
    setPassword,
    setRepeatPassword,
    loading,
  };
};
