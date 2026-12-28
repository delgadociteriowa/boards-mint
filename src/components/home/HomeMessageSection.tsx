import Link from 'next/link';

const HomeMessageSection = () => (
  <section className='home-message-section'>
    <h3 className='home-title'>Available for everyone</h3>
    <p className='text-center text-xl mb-6'>
      Boards is an easy and free platform with
      <br /> your favorite board games in a virtual version.
      <br />
      Just pick a game and let the fun begin.
    </p>
    <Link href='/info/about' className='home-message-link'>
      about
    </Link>
    <p className='home-games-text mt-20'>
      Boards is a totally free virtual board game app and a passion project. It
      is not affiliated with or endorsed by any trademark.
    </p>
    <p className='home-games-text mt-1'>
      This site uses{' '}
      <a
        className='text-blue-600 hover:text-blue-500'
        href='https://vercel.com/docs/analytics/privacy-policy'
        target='_blank'
        rel='noopener noreferrer'
      >
        Vercel Web Analytics
      </a>{' '}
      to anonymously measure visits. No cookies are set, users are not
      identified or tracked. More information in{' '}
      <Link
        href='/info/privacy'
        className='text-blue-600 hover:text-blue-500 font-bold'
      >
        privacy
      </Link>
      .
    </p>
  </section>
);

export default HomeMessageSection;
