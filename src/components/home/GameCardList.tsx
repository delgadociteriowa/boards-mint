import GameCard from './GameCard';

interface GameCard {
  background: string;
  title: string;
  paragraph: string;
  gameLink: string;
}

interface GameCardListProp {
  list: GameCard[];
}

const GameCardList = ({ list }: GameCardListProp) => {
  return (
    <div className='game-cards-wrapper'>
      {list.map((card: GameCard) => (
        <GameCard
          key={card.title}
          background={card.background}
          title={card.title}
          paragraph={card.paragraph}
          gameLink={card.gameLink}
        />
      ))}
    </div>
  );
};

export default GameCardList;
