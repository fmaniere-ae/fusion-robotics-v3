interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function Hero({ title, subtitle, backgroundImage }: HeroProps) {
  return (
    <section 
      className="relative bg-dark text-white py-24 md:py-32"
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      } : undefined}
    >
      {/* Overlay si image de fond */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-dark/80" />
      )}
      
      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-white/90">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Decoration floue en haut à droite */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
    </section>
  );
}