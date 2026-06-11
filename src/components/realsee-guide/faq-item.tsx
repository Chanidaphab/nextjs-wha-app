"use client";
import React from 'react';
import { FAQItem } from '@/types/realsee-guide';
import { RiAddLine, RiSubtractLine } from '@remixicon/react';

export const FAQItemComponent = ({ item }: { item: FAQItem }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <div className={`bg-realsee-surface border border-realsee-outline rounded-[20px] overflow-hidden transition-all ${isOpen ? 'ring-1 ring-realsee-primary' : ''}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-realsee-surface-soft transition-colors"
      >
        <span className="font-bold text-realsee-on-bg">{item.question}</span>
        <span className="text-realsee-primary">
          {isOpen ? <RiSubtractLine /> : <RiAddLine />}
        </span>
      </button>
      {isOpen && (
        <div className="p-5 pt-0 text-sm text-realsee-on-bg/80 leading-relaxed border-t border-realsee-outline">
          {item.answer}
          {item.link && (
            <a href={item.link} className="block mt-3 text-realsee-primary font-bold hover:underline">
              View detailed guide →
            </a>
          )}
        </div>
      )}
    </div>
  );
};
