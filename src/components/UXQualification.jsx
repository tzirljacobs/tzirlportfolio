import React from 'react';

export default function UXQualification({ compact = false }) {
  return (
    <div className={'ux-award flex flex-col items-center justify-center text-center text-white bg-[#10383b] ' +
      (compact ? 'h-full' : 'rounded-xl mb-8 py-6')}>
      <div className="flex items-center justify-center gap-3 w-full">
        <img className="w-[31%] max-w-[108px]" src="/kings-college.svg" alt="King’s College London" />
        <span aria-hidden="true">×</span>
        <img className={compact ? 'w-[25%]' : 'w-[32%] max-w-[120px]'} src="/fourthrev.png" alt="FourthRev" />
      </div>
      <p className="text-xs mt-2">UX Design Career Accelerator</p>
      <p className="font-serif text-xl italic">Distinction · 2023</p>
    </div>
  );
}
