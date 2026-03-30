interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: { container: 'h-8', five: 'text-2xl', cap: 'text-xs' },
    md: { container: 'h-10', five: 'text-3xl', cap: 'text-sm' },
    lg: { container: 'h-14', five: 'text-5xl', cap: 'text-base' },
  };

  const sizeClasses = sizes[size];

  return (
    <div className={`flex items-center gap-1 ${sizeClasses.container} ${className}`}>
      <div className="relative flex items-end">
        <span className={`${sizeClasses.five} font-black text-accent leading-none`}>
          5
        </span>
        <span className={`${sizeClasses.cap} font-bold text-primary uppercase tracking-wide leading-none mb-0.5`}>
          Cap
        </span>
      </div>
    </div>
  );
}
