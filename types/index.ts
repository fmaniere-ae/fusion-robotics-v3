// Types pour les composants Yellowcake

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface GalleryItem {
  image: string;
  alt: string;
  title: string;
}

export interface AccordionItem {
  title: string;
  content: string;
}

export interface ContactFormData {
  firstname: string;
  lastname: string;
  gender: 'Male' | 'Female';
  email: string;
  enquiryType: string;
  message: string;
  newsletter: boolean;
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export interface ButtonVariant {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export interface ContentSectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'full';
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export interface ContactInfoProps {
  address?: string;
  phone?: string;
  email?: string;
}

// Types pour le contenu Netlify CMS
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author?: string;
  excerpt?: string;
  featuredImage?: string;
  content: string;
  categories?: string[];
  tags?: string[];
}

export interface Page {
  slug: string;
  title: string;
  subtitle?: string;
  featuredImage?: string;
  content: string;
  template?: 'default' | 'contact' | 'components';
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  socialMediaCard?: {
    image: string;
  };
  socialLinks?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
  headerScripts?: string;
}