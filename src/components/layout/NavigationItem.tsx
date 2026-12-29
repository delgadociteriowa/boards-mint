import Link from 'next/link';

interface NavigationItemProps {
  href: string;
  text: string;
  current: boolean;
}

const NavigationItem = ({ href, text, current }: NavigationItemProps) => {
  const linkStyle =
    'no-underline text-2xl lowercase tracking-[2px] ml-2.5 md:text-lg';
  return (
    <li
      className={`list-none ${current ? 'font-semibold text-sky-600' : 'text-stone-600'} hover:text-sky-600`}
    >
      <Link href={href} className={`${linkStyle}`}>
        {text}
      </Link>
    </li>
  );
};

export default NavigationItem;
