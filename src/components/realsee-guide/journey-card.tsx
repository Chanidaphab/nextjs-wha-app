import React from 'react';
import { JourneyStep } from '@/types/realsee-guide';
import { RiArrowRightLine } from '@remixicon/react';

export const JourneyCard = ({ step }: { step: JourneyStep }) => {
  return (
    <div className="group relative p-6 md:p-8 bg-realsee-surface rounded-[24px] shadow-card transition-transform duration-200 hover:-translate-y-2 border border-transparent hover:border-realsee-outline">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center justify-center w-12 h-12 md:w-18 md:h-18 rounded-full bg-realsee-primary text-white font-black text-lg md:text-xl">
            {step.number}
          </span>
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-black text-realsee-on-bg mb-2 leading-tight">
            {step.label}
          </h3>
          <p className="text-sm md:text-base text-realsee-on-bg/70 leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
};
