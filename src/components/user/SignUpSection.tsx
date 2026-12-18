'use client';

import { useSignUp } from '@/app/hooks/useSignUp';
import { Toaster } from 'sonner';
import Line from '../visuals/Line';
import SectionTitle from '../visuals/SectionTitle';
import SignUpField from './SignUpField';
import SignUpFieldPass from './SignUpFieldPass';

const SignUpSection = () => {
  const {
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
  } = useSignUp();

  return (
    <>
      <section className='signup-title-wrapper'>
        <SectionTitle title='sign up' />
      </section>
      <section className='signup-section'>
        <form onSubmit={(e) => handleSubmit(e)}>
          <p>Fields with a * are required</p>
          <SignUpField
            label='email*'
            type='email'
            required={true}
            value={email}
            minLength={12}
            maxLength={254}
            onChange={setEmail}
          />
          <Line />
          <SignUpField
            label='username*'
            type='text'
            required={true}
            minLength={3}
            maxLength={20}
            value={username}
            onChange={setUsername}
          />
          <Line />
          <SignUpField
            label='first name*'
            type='text'
            required={true}
            minLength={2}
            maxLength={20}
            value={firstName}
            onChange={setFirstName}
            noNumber={true}
          />
          <Line />
          <SignUpField
            label='last name'
            type='text'
            minLength={2}
            maxLength={20}
            value={lastName}
            onChange={setLastName}
            noNumber={true}
          />
          <Line />
          <SignUpFieldPass
            label='password*'
            required={true}
            minLength={12}
            maxLength={128}
            value={password}
            onChange={setPassword}
          />
          <Line />
          <SignUpFieldPass
            label='confirm password*'
            required={true}
            minLength={12}
            maxLength={128}
            value={repeatPassword}
            onChange={setRepeatPassword}
          />
          <button
            type='submit'
            disabled={loading}
            className={`button-submit
              ${loading ? 'button-not-allowed' : 'button-allowed'}
            `}
          >
            sign up
          </button>
        </form>
      </section>
      <Toaster position='top-center' richColors />
    </>
  );
};

export default SignUpSection;
