import Image from 'next/image';
import Link from 'next/link';

interface CardProps {
  title: string;
  description?: string;
  image?: string;
  href?: string;
  date?: string;
  category?: string;
  author?: string;
  className?: string;
}

export default function Card({ 
  title, 
  description, 
  image, 
  href, 
  date,
  category,
  author,
  className = '' 
}: CardProps) {
  const CardWrapper = href ? Link : 'div';
  const wrapperProps = href ? { href } : {};

  return (
    <CardWrapper 
      {...wrapperProps}
      className={`group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow ${className}`}
    >
      {/* Image */}
      {image && (
        <div className="relative aspect-video overflow-hidden bg-gray-light">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {category && (
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary text-white rounded-full">
                {category}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Meta info */}
        {(date || author) && (
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            {date && <time>{date}</time>}
            {author && (
              <>
                <span>•</span>
                <span>{author}</span>
              </>
            )}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-dark/70 line-clamp-3">
            {description}
          </p>
        )}
      </div>
    </CardWrapper>
  );
}