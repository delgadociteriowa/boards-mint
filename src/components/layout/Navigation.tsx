'use client';
import { useAppSelector } from '@/state/hooks';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import CloseIcon from '../../assets/icon-close.svg';
import HamburguerIcon from '../../assets/icon-hamburger.svg';
import NavigationItem from './NavigationItem';

const Navigation = () => {
  const selectedGame = useAppSelector((state) => state.board.selectedGame);
  const pathname = usePathname();
  const { data: session } = useSession();
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    setOpenNav(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', openNav);

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, [openNav]);

  return (
    <nav id='nav' className={`${openNav ? 'nav-open' : 'nav-close'} nav`}>
      <div className='nav-wrapper'>
        <Link href='/' className='nav-logo'>
          <Image
            src='/logo-main.svg'
            alt='BOARDS-NOW'
            width={180}
            height={36}
            priority
            className='nav-logo-img'
          />
          <span className='nav-game-name'>{selectedGame}</span>
        </Link>
        <ul className='nav__links'>
          <NavigationItem
            href='/'
            text='home'
            current={pathname.length === 1 ? true : false}
          />
          <NavigationItem
            href='/games'
            text='games'
            current={pathname.includes('games') ? true : false}
          />
          <NavigationItem
            href='/info/about'
            text='about'
            current={pathname.includes('about') ? true : false}
          />
          {!session ? (
            <NavigationItem
              href='/user/login'
              text='login'
              current={pathname.includes('login') ? true : false}
            />
          ) : (
            <NavigationItem
              href='/user/account'
              text={'account'}
              current={pathname.includes('account') ? true : false}
            />
          )}
        </ul>
        <button
          onClick={() => setOpenNav(false)}
          className='nav__close nav__button'
        >
          <Image
            src={CloseIcon}
            alt='Close icon'
            width={20}
            height={20}
            className='block w-5 h-5'
          />
        </button>
        <button
          onClick={() => setOpenNav(true)}
          className='nav__hamburguer  nav__button'
        >
          <Image
            src={HamburguerIcon}
            alt='Menu icon'
            width={20}
            height={20}
            className='block w-5 h-5'
          />
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
