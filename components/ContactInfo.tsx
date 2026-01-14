interface ContactInfoProps {
  address?: string;
  phone?: string;
  email?: string;
}

export default function ContactInfo({ 
  address = "404 James St, Burleigh Heads QLD 4220",
  phone = "0987 123 456",
  email = "example@example.com"
}: ContactInfoProps) {
  return (
    <div className="space-y-6">
      {/* Address */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-6 h-6 text-primary">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-dark">{address}</p>
      </div>

      {/* Phone */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-6 h-6 text-primary">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        </div>
        <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-dark hover:text-primary transition-colors">
          {phone}
        </a>
      </div>

      {/* Email */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-6 h-6 text-primary">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
        </div>
        <a href={`mailto:${email}`} className="text-dark hover:text-primary transition-colors">
          {email}
        </a>
      </div>
    </div>
  );
}