import { Card } from 'antd';

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const StatCounter = ({ value, label, suffix = '', prefix = '' }: StatCounterProps) => {
  return (
    <Card 
      className="bg-brand-gray border-gray-100 text-center shadow-sm"
      styles={{ body: { padding: '2rem 1rem' } }}
    >
      <div className="text-4xl md:text-5xl font-black font-sora text-brand-navy mb-2">
        {prefix}{value}{suffix}
      </div>
      <div className="text-brand-muted font-bold tracking-widest uppercase text-xs">
        {label}
      </div>
    </Card>
  );
};

export default StatCounter;
