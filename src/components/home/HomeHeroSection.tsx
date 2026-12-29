import Image from 'next/image';
import Link from 'next/link';

const HomeHeroSection = () => {
  return (
    <section className='home-hero-section appear__main__element'>
      <Image
        src='/logo-text-hero.svg'
        alt='BOARDS-NOW'
        width={500}
        height={120}
        priority
        className='m-auto w-auto h-7 md:h-9'
      />
      <div className='home-hero-ornament'>
        <div className='w-16 h-0.5 bg-stone-200'></div>
        <Image
          src='/logo-hero.svg'
          alt=''
          width={40}
          height={40}
          priority
          className='w-auto h-8'
        />
        <div className='w-16 h-0.5 bg-stone-200'></div>
      </div>
      <h2 className='home-hero-slogan'>
        Classic games. Anywhere, anytime.
        <br />
        Online and offline.
      </h2>
      <div className='home-hero-links-wrapper'>
        <Link href='/games' className='home-hero-link'>
          Games
        </Link>
        <Link href='/info/about' className='home-hero-link'>
          About
        </Link>
      </div>
    </section>
  );
};

export default HomeHeroSection;
