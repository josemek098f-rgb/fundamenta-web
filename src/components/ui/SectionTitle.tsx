interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionTitle = ({ title, subtitle, className = '' }: SectionTitleProps) => {
  return (
    <div className={`flex flex-col gap-4 text-center md:text-left ${className}`}>
      <div className="flex items-center gap-3 justify-center md:justify-start">
        <div className="w-12 h-[1px] bg-brand-gold"></div>
        <h2 className="text-2xl md:text-4xl font-bold font-sora text-white">{title}</h2>
      </div>
      {subtitle && <p className="text-white/70 max-w-2xl text-lg">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
