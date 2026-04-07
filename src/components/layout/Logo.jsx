import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/lib/siteConfig';

export default function Logo({ showSlogan = false, className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      {siteConfig.logo ? (
        <img
          src={siteConfig.logo}
          alt={siteConfig.businessName}
          className="h-10 w-auto object-contain"
        />
      ) : (
        <div className="flex flex-col leading-tight">
          <span className="font-mono text-sm tracking-widest text-foreground font-bold">
            {siteConfig.businessName}
          </span>
          {showSlogan && (
            <span className="text-[10px] text-primary font-mono tracking-wide">
              {siteConfig.slogan}
            </span>
          )}
        </div>
      )}
      {siteConfig.logo && showSlogan && (
        <span className="text-[10px] text-primary font-mono tracking-wide hidden sm:block">
          {siteConfig.slogan}
        </span>
      )}
    </Link>
  );
}