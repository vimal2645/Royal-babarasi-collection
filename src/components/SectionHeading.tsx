import { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  action,
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col md:flex-row items-start md:items-end justify-between gap-2 mb-8 ${
        align === 'center' ? 'md:flex-col md:items-center md:text-center' : ''
      } ${className}`}
    >
      <div>
        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#1C1C1E] leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm text-gray-500 max-w-md">{subtitle}</p>
        )}
        {/* Gold underline */}
        <div
          className={`mt-3 h-0.5 w-12 bg-[#C9A24B] ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        />
      </div>
      {action && <div className="mt-2 md:mt-0">{action}</div>}
    </div>
  );
}
