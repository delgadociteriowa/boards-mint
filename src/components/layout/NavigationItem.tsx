import Link from 'next/link';

interface NavigationItemProps {
  href: string;
  text: string;
  current: boolean;
}

const NavigationItem = ({ href, text, current }: NavigationItemProps) => {
  return (
    <li
      className={`nav__li ${current ? 'font-semibold text-sky-600' : 'text-stone-600'}`}
    >
      <Link href={href} className='nav__link'>
        {text}
      </Link>
    </li>
  );
};

export default NavigationItem;
