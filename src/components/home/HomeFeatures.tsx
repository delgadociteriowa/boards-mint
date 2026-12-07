import ChessIcon from '../../assets/chess-board-solid.svg';
import HandHeartIcon from '../../assets/hand-holding-heart-solid.svg';
import MobileIcon from '../../assets/mobile-screen-solid.svg';
import FeatureCard from './FeatureCard';

interface Feature {
  icon: string;
  altText: string;
  title: string;
  paragraph: string;
}

const HomeFeatures = () => {
  const features: Feature[] = [
    {
      icon: ChessIcon,
      altText: 'Chess icon',
      title: 'No Restrictions',
      paragraph: 'Place the pieces wherever you want',
    },
    {
      icon: HandHeartIcon,
      altText: 'A hand holding a heart icon',
      title: 'Totally Free',
      paragraph: 'Easy access without payments, without ads',
    },
    {
      icon: MobileIcon,
      altText: 'Mobile icon',
      title: 'Play Anywhere',
      paragraph: 'Play on mobile, tablet or desktop',
    },
  ];

  return (
    <section className='home-features-section appear__main__element'>
      <h3 className='home-title'>Boards makes it easy</h3>
      <div className='home-features-wrapper'>
        {features.map((feature) => (
          <FeatureCard
            key={feature.altText}
            icon={feature.icon}
            altText={feature.altText}
            title={feature.title}
            paragraph={feature.paragraph}
          />
        ))}
      </div>
    </section>
  );
};

export default HomeFeatures;
