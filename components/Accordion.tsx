'use client';

import { useState } from 'react';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div 
          key={index} 
          className="border border-gray-border rounded-md overflow-hidden"
        >
          <button
            onClick={() => toggleItem(index)}
            className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-light transition-colors"
          >
            <span className="font-medium text-dark uppercase tracking-wide text-sm">
              {item.title}
            </span>
            <svg
              className={`w-5 h-5 text-dark transition-transform duration-200 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          
          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-light border-t border-gray-border">
              <p className="text-dark/80">
                {item.content}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}