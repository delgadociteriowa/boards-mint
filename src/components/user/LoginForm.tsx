'use client';

import { useLogin } from '@/app/hooks/useLogin';
import GoogleLogo from '@/assets/b-google.png';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import SectionTitle from '../visuals/SectionTitle';
import Spinner from '../visuals/Spinner';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    dispatch,
    identifier,
    password,
    loading,
    error,
    handleLogin,
    signIn,
    setIdentifier,
    setPassword,
  } = useLogin();

  return (
    <form onSubmit={handleLogin} className='login-form'>
      <div className='login-title-wrap'>
        <SectionTitle title='login' />
      </div>
      <div className='login-field-wrap'>
        <label>username / email</label>
        <input
          type='text'
          required
          maxLength={50}
          value={identifier}
          disabled={loading}
          onChange={(e) => dispatch(setIdentifier(e.target.value))}
        />
      </div>
      <div className='login-field-wrap'>
        <label>password</label>
        <div className='relative'>
          <input
            type={showPassword ? 'text' : 'password'}
            required
            maxLength={50}
            value={password}
            disabled={loading}
            onChange={(e) => dispatch(setPassword(e.target.value))}
            className='w-full pr-12'
          />
          <button type='button' onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>
      <p
        className={`text-red-500 h-2 text-center transition-opacity duration-6000 ${
          error ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {error}
      </p>
      {!loading ? (
        <>
          <button type='submit' disabled={loading} className='login-submit'>
            sign in
          </button>

          <div className='login-message'>
            <span className='block'>
              Sign up{' '}
              <Link
                href='/user/signup'
                className='text-sky-600 hover:text-sky-500'
              >
                here
              </Link>{' '}
              if you don't have an account yet.
            </span>
            <span className='block'>or sign in / sign up with:</span>
          </div>

          <button
            type='button'
            onClick={() => signIn('google', { callbackUrl: '/user/account' })}
            disabled={loading}
            className='login-google'
          >
            {loading ? (
              'loading...'
            ) : (
              <>
                <Image src={GoogleLogo} alt='Google' width={24} height={24} />
                <span>Google</span>
              </>
            )}
          </button>
        </>
      ) : (
        <Spinner />
      )}
    </form>
  );
};

export default LoginForm;
