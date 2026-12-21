import Image from 'next/image';
import Mailbox from '../../../assets/mailbox.svg';

const Inbox = () => {
  return (
    <section className='pt-10 pb-70 px-10 text-stone-600'>
      <h3 className='text-center text-4xl tracking-[2px] mt-10 mb-8'>
        Verify Your Email Address
      </h3>
      <p className='text-center text-xl mb-10'>
        Your account has been successfully created!
        <br /> We've sent you an email with a verification link.
        <br />
        <br /> Please check your inbox and click the link to activate your
        account.
      </p>
      <figure className='h-40 mx-0 my-16'>
        <Image
          src={Mailbox}
          alt='Mail box image'
          className='block h-full mx-auto my-0'
          width={500}
          height={500}
        />
      </figure>
    </section>
  );
};
export default Inbox;
