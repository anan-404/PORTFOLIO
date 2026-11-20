import React from 'react';

interface LogoProps {
  type: string;
  className?: string;
}

export const CredentialMiniLogo: React.FC<LogoProps> = ({ type, className = 'w-4 h-4' }) => {
  switch (type) {
    case 'google':
      return (
        <span className="font-sans font-bold text-sm tracking-tight text-[#242421] dark:text-[#F5F2EB] select-none">
          G
        </span>
      );

    case 'hubspot':
      return (
        <span className="font-sans font-bold text-[11px] tracking-tight text-[#242421] dark:text-[#F5F2EB] select-none">
          HubSpot
        </span>
      );

    case 'linkedin':
      return (
        <div className="flex items-center gap-1 select-none">
          <span className="bg-[#242421] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#242421] text-[9px] font-bold px-1 rounded-xs">
            in
          </span>
          <span className="font-sans font-bold text-[10px] text-[#242421] dark:text-[#F5F2EB] tracking-tight">
            Learning
          </span>
        </div>
      );

    case 'chatgpt':
      return (
        <div className="flex items-center gap-1 select-none">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
            <path d="M22.28 9.82a6 6 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9 6.07 6.07 0 0 0-4.27 2.17 6 6 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 6 6 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 6 6 0 0 0 3.99-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.5 4.5 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5zm-9.66-4.13a4.5 4.5 0 0 1-.53-3.01l.14.09 4.78 2.75a.8.8 0 0 0 .78 0l5.85-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.5 4.5 0 0 1 2.37-1.98v5.69a.8.8 0 0 0 .39.67l5.81 3.36-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.87zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.67a.8.8 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.77-2.78a.8.8 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.14l-2.02-1.17a.08.08 0 0 1-.04-.05V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.8.8 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
          </svg>
          <span className="font-sans font-bold text-[10px] tracking-tight">ChatGPT</span>
        </div>
      );

    case 'claude':
      return (
        <div className="flex items-center gap-1 select-none">
          <span className="text-[#D97706] font-bold text-xs">✳</span>
          <span className="font-sans font-bold text-[10px] tracking-tight text-[#242421] dark:text-[#F5F2EB]">Claude</span>
        </div>
      );

    case 'upgrad':
      return (
        <div className="flex items-center justify-center font-bold tracking-tight select-none">
          <span className="text-[#E53935] text-[10.5px] font-sans">up</span>
          <span className="text-[#242421] dark:text-[#F5F2EB] text-[10.5px] font-sans">Grad</span>
        </div>
      );

    case 'skillindia':
      return (
        <span className="text-[9px] font-mono font-bold tracking-tight text-[#242421] dark:text-[#F5F2EB] uppercase select-none">
          Skill India
        </span>
      );

    case 'uniathena':
      return (
        <span className="text-[10px] font-sans font-bold tracking-tight text-[#242421] dark:text-[#F5F2EB] select-none">
          UniAthena
        </span>
      );

    case 'semrush':
      return (
        <span className="text-[10px] font-sans font-bold tracking-tight text-[#242421] dark:text-[#F5F2EB] select-none">
          Semrush
        </span>
      );

    default:
      return (
        <div className="w-2.5 h-2.5 rounded-full bg-[#A34D3E] dark:bg-[#C76654]" />
      );
  }
};
