import React from 'react';

interface MHKLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const MHKLogo: React.FC<MHKLogoProps> = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: { width: 80, text: 'text-lg' },
    md: { width: 120, text: 'text-2xl' },
    lg: { width: 160, text: 'text-3xl' },
  };

  const { text } = sizes[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* MHK Logo with network nodes */}
      <div className="relative">
        <span className={`font-bold ${text} tracking-tight text-foreground`}>
          MHK
        </span>
        <span className="text-xs text-muted-foreground block -mt-1">TECH INC</span>
      </div>
      {/* Network nodes visualization */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="ml-1">
        {/* Central node */}
        <circle cx="20" cy="20" r="4" fill="hsl(var(--blue-accent))" />
        {/* Outer nodes */}
        <circle cx="8" cy="12" r="2" fill="hsl(var(--cta))" />
        <circle cx="32" cy="8" r="2" fill="hsl(var(--primary))" />
        <circle cx="35" cy="25" r="2.5" fill="hsl(var(--blue-accent))" />
        <circle cx="10" cy="32" r="2" fill="hsl(var(--cta))" />
        <circle cx="28" cy="35" r="1.5" fill="hsl(var(--primary))" />
        {/* Connection lines */}
        <line x1="20" y1="20" x2="8" y2="12" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.5" />
        <line x1="20" y1="20" x2="32" y2="8" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.5" />
        <line x1="20" y1="20" x2="35" y2="25" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.5" />
        <line x1="20" y1="20" x2="10" y2="32" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.5" />
        <line x1="20" y1="20" x2="28" y2="35" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.5" />
      </svg>
    </div>
  );
};

export default MHKLogo;
