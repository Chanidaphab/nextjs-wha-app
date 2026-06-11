import React from 'react';
import { ResourceLink } from '@/types/realsee-guide';
import { RiExternalLinkLine } from '@remixicon/react';

export const ResourceCard = ({ resource }: { resource: ResourceLink }) => {
  return (
    <div className="p-5 bg-realsee-surface border border-realsee-outline rounded-[20px] transition-all duration-200 hover:bg-realsee-surface-soft group">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-realsee-surface-soft rounded-lg text-realsee-primary">
          {resource.icon}
        </div>
        <div className="flex-1">
          <span className="text-[12px] font-extrabold text-realsee-primary uppercase tracking-wider">
            {resource.label}
          </span>
          <h3 className="text-lg font-black text-realsee-on-bg mt-1 mb-2">
            {resource.title}
          </h3>
          <p className="text-sm text-realsee-on-bg/70 leading-relaxed mb-4">
            {resource.description}
          </p>
          <a 
            href={resource.url} 
            className="inline-flex items-center gap-1 text-sm font-bold text-realsee-primary group-hover:translate-x-1 transition-transform duration-200"
          >
            Learn more <RiExternalLinkLine className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
