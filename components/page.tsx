'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import ContentSection from '@/components/ContentSection';
import Gallery from '@/components/Gallery';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';
import Modal from '@/components/Modal';

const galleryItems = [
  {
    image: '/images/yellow-rope.jpg',
    alt: 'yellow rope image',
    title: 'Yellow Rope',
  },
  {
    image: '/images/umbrellas.jpg',
    alt: 'umbrellas',
    title: 'a bunch of umbrellas',
  },
  {
    image: '/images/yellow-ice-cream.jpg',
    alt: 'yellow ice cream',
    title: 'Yellow Ice Cream',
  },
];

const accordionItems = [
  {
    title: 'TACITI LOREM',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sed diam sapien. Sed semper urna dictum tellus lacinia vehicula.',
  },
  {
    title: 'TACITI LOREM',
    content: 'Vestibulum quam nulla, volutpat sollicitudin finibus ac, dapibus et eros. Maecenas sed diam at neque hendrerit efficitur.',
  },
  {
    title: 'TACITI LOREM',
    content: 'Fusce non ipsum efficitur, tincidunt nibh et, aliquet turpis. Suspendisse potenti. Vivamus euismod massa ut sem venenatis.',
  },
  {
    title: 'TACITI LOREM',
    content: 'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
  },
];

export default function ComponentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Hero 
        title="Components Page"
        subtitle="This is the components page subtitle."
      />

      <ContentSection title="This is a container component">
        <p>
          A sem ve rus sodales ut varius semetics sed ut dolor <a href="#">dolore magna</a> aliquam lorem.
          Risus Ibumis imperdiet facilisis. Rhocus a dignissim ad fermentum eget a nam et
          nisi sed ut dolor. Taciti lorem torquent nec a purus a blandit parturient cubilia
          vestibulum volutpat ad et parturient a ipsum natoque malesuada curabitur.
        </p>
        <p className="font-mono">
          <a href="#">Rhoncus a ultrices</a> enim a dignissim ad fermentum eget a nam et a 
          elit undo ante. Taciti lorem torquent a purus a blandit parturient a massa sed
          monospace text.
        </p>
      </ContentSection>

      <ContentSection title="Our gallery component" maxWidth="full">
        <Gallery items={galleryItems} columns={3} />
      </ContentSection>

      <ContentSection maxWidth="lg">
        <h2 className="text-2xl font-bold mb-6">You can use videos, images and text.</h2>
        
        {/* Video embed example */}
        <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-12">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Background video section */}
        <div className="relative h-64 rounded-lg overflow-hidden mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center justify-center">
            <p className="text-white text-3xl font-bold text-center px-4">
              Also background videos, with poster image & title overlay.
            </p>
          </div>
          <div className="absolute inset-0 bg-gray-300">
            {/* Placeholder for background video */}
          </div>
        </div>
      </ContentSection>

      <ContentSection maxWidth="md">
        <Accordion items={accordionItems} />
      </ContentSection>

      <ContentSection>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Simple Popup Example</h2>
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => setIsModalOpen(true)}
          >
            Click to launch popup
          </Button>
        </div>
      </ContentSection>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Example Popup"
        size="md"
      >
        <div className="space-y-4">
          <p>
            This is a simple popup modal. You can put any content here!
          </p>
          <p>
            Click the X button, press Escape, or click outside to close.
          </p>
          <div className="flex gap-4 pt-4">
            <Button 
              variant="primary" 
              onClick={() => setIsModalOpen(false)}
            >
              Got it
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}