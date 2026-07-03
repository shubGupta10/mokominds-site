
interface SectionHeaderProps {
  title: string;
  label?: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export function SectionHeader({
  title,
  label,
  description,
  className = "",
  align = 'left',
}: SectionHeaderProps) {
  const alignClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right'
  };

  return (
    <div className={`flex flex-col gap-4 mb-12 md:mb-16 ${alignClasses[align]} ${className}`.trim()}>
      {label && (
        <span className="text-sm font-bold tracking-wider uppercase text-secondary">
          {label}
        </span>
      )}
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      
      {description && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
