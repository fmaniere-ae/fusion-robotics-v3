interface ContentSectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'full';
}

export default function ContentSection({ 
  title, 
  children, 
  className = '',
  maxWidth = 'md'
}: ContentSectionProps) {
  const maxWidths = {
    sm: 'max-w-2xl',
    md: 'max-w-3xl',
    lg: 'max-w-5xl',
    full: 'max-w-container',
  };

  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className={`${maxWidths[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8`}>
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-8">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}