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
    <nav
      id='nav'
      className={`${openNav ? 'nav-open' : 'nav-close'} nav w-[90%] my-0 mx-auto max-w-300 py-5 px-0 grid grid-cols-[max-content_max-content] justify-between`}
    >
      <Link
        href='/'
        className='mr-auto flex items-baseline font-brand text-2xl text-stone-600 no-underline z-40'
      >
        <Image
          src='/logo-main.svg'
          alt='BOARDS-NOW'
          width={180}
          height={36}
          priority
          className='h-4 md:h-6 w-auto'
        />
        <span className='inline font-texts ml-1 uppercase tracking-[1px] text-stone-600/80 text-[.75rem] font-semibold'>
          {selectedGame}
        </span>
      </Link>
      <ul className='nav__links absolute bg-stone-200/90 inset-0 z-30 min-h-125 sm:min-h-100 py-0 pl-[5%] pr-0 grid gap-7 md:static md:min-h-0 md:p-0 md:bg-transparent md:grid-flow-col md:gap-[1em]'>
        <NavigationItem
          href='/'
          color='text-stone-600 hover:text-stone-800'
          text='home'
          current={pathname.length === 1 ? true : false}
        />
        <NavigationItem
          href='/games'
          color='text-stone-600 hover:text-stone-800'
          text='games'
          current={pathname.includes('games') ? true : false}
        />
        <NavigationItem
          href='/info/about'
          color='text-stone-600 hover:text-stone-800'
          text='about'
          current={pathname.includes('about') ? true : false}
        />
        {!session ? (
          <NavigationItem
            href='/user/login'
            color='text-sky-700 hover:text-sky-500'
            text='login'
            current={pathname.includes('login') ? true : false}
          />
        ) : (
          <NavigationItem
            href='/user/account'
            color='text-sky-700 hover:text-sky-500'
            text={'account'}
            current={pathname.includes('account') ? true : false}
          />
        )}
      </ul>
      <button
        onClick={() => setOpenNav(false)}
        className='nav__close place-self-center cursor-pointer z-40'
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
        className='nav__hamburguer place-self-center cursor-pointer z-40'
      >
        <Image
          src={HamburguerIcon}
          alt='Menu icon'
          width={20}
          height={20}
          className='block w-5 h-5'
        />
      </button>
    </nav>
  );
};

export default Navigation;
