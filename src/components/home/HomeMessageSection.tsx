import Link from 'next/link';

const HomeMessageSection = () => (
  <section className='home-message-section'>
    <p className='home-games-text'>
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
