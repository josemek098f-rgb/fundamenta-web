import { Card } from 'antd';

interface ProjectCardProps {
  title: string;
  category?: string;
  imageUrl?: string;
}

const ProjectCard = ({ title, category, imageUrl }: ProjectCardProps) => {
  return (
    <Card
      className="bg-white border-gray-100 overflow-hidden group cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
      styles={{ body: { padding: 0 } }}
    >
      <div className="aspect-video bg-brand-gray relative overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-muted/10 bg-gradient-to-tr from-brand-gray to-white">
            <span className="font-sora text-xl font-bold px-4 text-center">{title}</span>
          </div>
        )}
      </div>
      <div className="p-6 bg-white">
        {category && <span className="text-brand-blue text-xs font-bold uppercase tracking-wider mb-2 block">{category}</span>}
        <h4 className="text-xl font-black font-sora text-brand-navy leading-tight">{title}</h4>
      </div>
    </Card>
  );
};

export default ProjectCard;
