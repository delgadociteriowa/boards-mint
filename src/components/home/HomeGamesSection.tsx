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
      background: 'bg-game-go',
      title: 'go',
      paragraph: 'Place stones to control the largest area on the board.',
      gameLink: 'go',
    },
  ];
  return (
    <section className='home-games-section'>
      {/* <h3 className='home-title'>Play endless classics</h3> */}
      <GameCardList list={games} />
      <Link href='/games' className='home-games-link'>
        more games
      </Link>
    </section>
  );
};

export default HomeGamesSection;
