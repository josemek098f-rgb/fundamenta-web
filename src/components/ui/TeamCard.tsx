import { Card } from 'antd';

interface TeamCardProps {
  name: string;
  role: string;
  imageUrl?: string;
}

const TeamCard = ({ name, role, imageUrl }: TeamCardProps) => {
  return (
    <Card
      className="bg-white border-gray-200 overflow-hidden group hover:border-brand-navy transition-all h-full shadow-sm hover:shadow-md"
      styles={{ body: { padding: 0 } }}
    >
      <div className="aspect-[4/5] bg-brand-gray relative overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-muted/20">
            <span className="font-sora text-5xl font-bold">{name.charAt(0)}</span>
          </div>
        )}
      </div>
      <div className="p-6 relative z-10 bg-white">
        <h4 className="text-lg font-bold font-sora text-brand-dark">{name}</h4>
        <p className="text-brand-navy text-sm font-medium mt-1 uppercase tracking-wider">{role}</p>
      </div>
    </Card>
  );
};

export default TeamCard;
