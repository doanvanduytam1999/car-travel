type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={`text-center ${className}`}>
      {subtitle && <p className="text-accent font-semibold mb-2">{subtitle}</p>}
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
    </div>
  );
}
