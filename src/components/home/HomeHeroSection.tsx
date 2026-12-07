import Link from 'next/link';

const HomeHeroSection = () => {
  return (
    <section className='home-hero-section appear__main__element'>
      <h1 className='home-hero-title '>BOARDS-NOW</h1>
      <div className='home-hero-ornament'>
        <div className='w-16 h-0.5 bg-stone-200'></div>
        <p className='text-4xl'>♞</p>
        <div className='w-16 h-0.5 bg-stone-200'></div>
      </div>
      <h2 className='home-hero-slogan'>
        Classic board games. Anywhere, anytime.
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
