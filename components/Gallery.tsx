import Image from 'next/image';

interface GalleryItem {
  image: string;
  alt: string;
  title: string;
}

interface GalleryProps {
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
}

export default function Gallery({ items, columns = 3 }: GalleryProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  return (
    <div className={`grid grid-cols-1 ${gridCols[columns]} gap-8`}>
      {items.map((item, index) => (
        <div key={index} className="group">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-light mb-4">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <h3 className="text-center text-dark font-medium">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  );
}