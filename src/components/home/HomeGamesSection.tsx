import Link from 'next/link';
import GameCardList from './GameCardList';

const HomeGamesSection = () => {
  const games = [
    {
      background: 'bg-game-chess',
      title: 'chess',
      paragraph: "Checkmate your opponent's king and master the game.",
      gameLink: 'chess',
    },
    {
      background: 'bg-game-checkers',
      title: 'checkers',
      paragraph: 'Jump over pieces to claim the board and win the game.',
      gameLink: 'checkers',
    },
    {
      background: 'bg-game-reversi',
      title: 'reversi',
      paragraph: 'Flip your opponent pieces with strategy and logic.',
      gameLink: 'reversi',
    },
    {
      background: 'bg-game-tic-tac-toe',
      title: 'tic-tac-toe',
      paragraph: 'Defeat your rivals by forming lines. A classic.',
      gameLink: 'tic-tac-toe',
    },
  ];
  return (
    <section className='home-games-section'>
      <h3 className='home-title'>Play endless classics</h3>
      <GameCardList list={games} />
      <Link href='/games' className='home-games-link'>
        more
      </Link>
      <p className='home-games-text mt-10'>
        Boards is a totally free virtual board game app and a passion project.
        It is not affiliated with or endorsed by any trademark.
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
};

export default HomeGamesSection;
