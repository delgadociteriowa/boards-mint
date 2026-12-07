import Link from 'next/link';

interface GameCardProps {
  background: string;
  title: string;
  paragraph: string;
  gameLink: string;
}

const GameCard = ({
  background,
  title,
  paragraph,
  gameLink,
}: GameCardProps) => (
  <div className={`${background} game-card`}>
    <h4 className='game-card-title'>{title}</h4>
    <p className='text-stone-200 text-xl'>{paragraph}</p>
    <Link
      className='game-card-link'
      href={gameLink === 'soon' ? `/info/${gameLink}` : `/games/${gameLink}`}
    >
      {gameLink === 'soon' ? 'coming soon' : 'new game'}
    </Link>
  </div>
);

export default GameCard;
