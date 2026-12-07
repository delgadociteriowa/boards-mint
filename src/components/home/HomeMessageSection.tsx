import Link from 'next/link';

const HomeMessageSection = () => (
  <section className='home-message-section'>
    <h3 className='home-title'>Available to everyone</h3>
    <p className='text-center text-xl mb-6'>
      Boards is an easy and free platform with
      <br /> your favorite board games in a virtual version.
      <br />
      Just pick a game and let the fun begin.
    </p>
    <Link href='/info/about' className='home-message-link'>
      about
    </Link>
  </section>
);

export default HomeMessageSection;
