import Image, { StaticImageData } from 'next/image';

interface FeatureCardProps {
  icon: StaticImageData | string;
  altText: string;
  title: string;
  paragraph: string;
}

const FeatureCard = ({ icon, altText, title, paragraph }: FeatureCardProps) => (
  <div className='flex flex-col items-center justify-center'>
    <figure className='home-features-figure'>
      <Image
        src={icon}
        alt={altText}
        className='block h-full mx-auto my-0'
        width={80}
        height={80}
      />
    </figure>
    <h4 className='home-features-item-title'>{title}</h4>
    <p className='text-center w-50'>{paragraph}</p>
  </div>
);

export default FeatureCard;
