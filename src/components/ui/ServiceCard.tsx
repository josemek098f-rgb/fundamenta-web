import { Card } from 'antd';
import type { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

const ServiceCard = ({ title, description, icon }: ServiceCardProps) => {
  return (
    <Card 
      className="bg-white border-gray-200 hover:border-brand-navy hover:shadow-lg transition-all duration-300 group h-full"
      styles={{ body: { padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', height: '100%' } }}
    >
      <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center text-brand-navy mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-100 shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-sora text-brand-navy mb-3">{title}</h3>
      <p className="text-brand-muted leading-relaxed flex-grow">{description}</p>
    </Card>
  );
};

export default ServiceCard;
