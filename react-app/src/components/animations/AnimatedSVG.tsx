import React from 'react';

// انیمیشن پروژه‌ها - برای بخش Hero
export const ProjectAnimation = () => (
  <svg width="200" height="120" viewBox="0 0 200 120" className="absolute top-4 right-4 opacity-20">
    <defs>
      <linearGradient id="projectGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* پروژه‌های در حال حرکت */}
    <rect x="10" y="20" width="40" height="25" rx="4" fill="url(#projectGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,-5; 0,0"
        dur="3s"
        repeatCount="indefinite"
      />
    </rect>
    
    <rect x="60" y="30" width="35" height="20" rx="3" fill="url(#projectGradient)" opacity="0.6">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,5; 0,0"
        dur="2.5s"
        repeatCount="indefinite"
      />
    </rect>
    
    <rect x="105" y="15" width="45" height="30" rx="5" fill="url(#projectGradient)" opacity="0.7">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,-3; 0,0"
        dur="4s"
        repeatCount="indefinite"
      />
    </rect>
    
    {/* خطوط اتصال */}
    <path d="M50 32 L60 40" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.4">
      <animate attributeName="opacity" values="0.4; 0.8; 0.4" dur="2s" repeatCount="indefinite" />
    </path>
    
    <path d="M95 40 L105 30" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.4">
      <animate attributeName="opacity" values="0.4; 0.8; 0.4" dur="2.5s" repeatCount="indefinite" />
    </path>
  </svg>
);

// انیمیشن آمار - برای بخش Stats
export const StatsAnimation = () => (
  <svg width="150" height="100" viewBox="0 0 150 100" className="absolute top-2 right-2 opacity-15">
    <defs>
      <linearGradient id="statsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* نمودارهای در حال رشد */}
    <rect x="20" y="60" width="8" height="30" fill="url(#statsGradient)" opacity="0.8">
      <animate attributeName="height" values="0; 30; 0" dur="3s" repeatCount="indefinite" />
      <animate attributeName="y" values="90; 60; 90" dur="3s" repeatCount="indefinite" />
    </rect>
    
    <rect x="40" y="50" width="8" height="40" fill="url(#statsGradient)" opacity="0.7">
      <animate attributeName="height" values="0; 40; 0" dur="2.5s" repeatCount="indefinite" />
      <animate attributeName="y" values="90; 50; 90" dur="2.5s" repeatCount="indefinite" />
    </rect>
    
    <rect x="60" y="40" width="8" height="50" fill="url(#statsGradient)" opacity="0.9">
      <animate attributeName="height" values="0; 50; 0" dur="4s" repeatCount="indefinite" />
      <animate attributeName="y" values="90; 40; 90" dur="4s" repeatCount="indefinite" />
    </rect>
    
    <rect x="80" y="35" width="8" height="55" fill="url(#statsGradient)" opacity="0.6">
      <animate attributeName="height" values="0; 55; 0" dur="3.5s" repeatCount="indefinite" />
      <animate attributeName="y" values="90; 35; 90" dur="3.5s" repeatCount="indefinite" />
    </rect>
  </svg>
);

// انیمیشن همکاری - برای بخش Features
export const CollaborationAnimation = () => (
  <svg width="180" height="120" viewBox="0 0 180 120" className="absolute top-4 left-4 opacity-20">
    <defs>
      <linearGradient id="collabGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* دایره‌های کاربران */}
    <circle cx="30" cy="30" r="15" fill="url(#collabGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="scale"
        values="1; 1.1; 1"
        dur="2s"
        repeatCount="indefinite"
      />
    </circle>
    
    <circle cx="80" cy="50" r="12" fill="url(#collabGradient)" opacity="0.7">
      <animateTransform
        attributeName="transform"
        type="scale"
        values="1; 1.2; 1"
        dur="2.5s"
        repeatCount="indefinite"
      />
    </circle>
    
    <circle cx="130" cy="35" r="18" fill="url(#collabGradient)" opacity="0.6">
      <animateTransform
        attributeName="transform"
        type="scale"
        values="1; 1.15; 1"
        dur="3s"
        repeatCount="indefinite"
      />
    </circle>
    
    {/* خطوط اتصال */}
    <path d="M45 30 Q65 40 68 50" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.5">
      <animate attributeName="opacity" values="0.5; 0.8; 0.5" dur="2s" repeatCount="indefinite" />
    </path>
    
    <path d="M92 50 Q110 42 112 35" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.5">
      <animate attributeName="opacity" values="0.5; 0.8; 0.5" dur="2.5s" repeatCount="indefinite" />
    </path>
  </svg>
);

// انیمیشن یکپارچه‌سازی - برای بخش Integrations
export const IntegrationAnimation = () => (
  <svg width="200" height="100" viewBox="0 0 200 100" className="absolute top-2 left-2 opacity-15">
    <defs>
      <linearGradient id="integrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* آیکون‌های در حال چرخش */}
    <rect x="20" y="20" width="20" height="20" rx="4" fill="url(#integrationGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="0 30 30; 360 30 30"
        dur="4s"
        repeatCount="indefinite"
      />
    </rect>
    
    <circle cx="70" cy="30" r="12" fill="url(#integrationGradient)" opacity="0.7">
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="0 70 30; 360 70 30"
        dur="3s"
        repeatCount="indefinite"
      />
    </circle>
    
    <polygon points="120,20 140,20 130,40" fill="url(#integrationGradient)" opacity="0.6">
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="0 130 30; 360 130 30"
        dur="5s"
        repeatCount="indefinite"
      />
    </polygon>
    
    <rect x="160" y="25" width="20" height="10" rx="2" fill="url(#integrationGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="0 170 30; 360 170 30"
        dur="3.5s"
        repeatCount="indefinite"
      />
    </rect>
  </svg>
);

// انیمیشن نظرات - برای بخش Testimonials
export const TestimonialAnimation = () => (
  <svg width="160" height="80" viewBox="0 0 160 80" className="absolute top-2 right-2 opacity-20">
    <defs>
      <linearGradient id="testimonialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* ستاره‌های در حال چشمک زدن */}
    <polygon points="20,20 25,35 40,35 28,45 33,60 20,50 7,60 12,45 0,35 15,35" 
             fill="url(#testimonialGradient)" opacity="0.8">
      <animate attributeName="opacity" values="0.8; 0.3; 0.8" dur="2s" repeatCount="indefinite" />
    </polygon>
    
    <polygon points="60,15 65,30 80,30 68,40 73,55 60,45 47,55 52,40 40,30 55,30" 
             fill="url(#testimonialGradient)" opacity="0.7">
      <animate attributeName="opacity" values="0.7; 0.2; 0.7" dur="2.5s" repeatCount="indefinite" />
    </polygon>
    
    <polygon points="100,25 105,40 120,40 108,50 113,65 100,55 87,65 92,50 80,40 95,40" 
             fill="url(#testimonialGradient)" opacity="0.6">
      <animate attributeName="opacity" values="0.6; 0.1; 0.6" dur="3s" repeatCount="indefinite" />
    </polygon>
  </svg>
);

// انیمیشن قیمت‌گذاری - برای بخش Pricing
export const PricingAnimation = () => (
  <svg width="180" height="100" viewBox="0 0 180 100" className="absolute top-2 left-2 opacity-15">
    <defs>
      <linearGradient id="pricingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* کارت‌های قیمت در حال حرکت */}
    <rect x="10" y="20" width="40" height="50" rx="8" fill="url(#pricingGradient)" opacity="0.7">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,-5; 0,0"
        dur="3s"
        repeatCount="indefinite"
      />
    </rect>
    
    <rect x="70" y="15" width="40" height="55" rx="8" fill="url(#pricingGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,5; 0,0"
        dur="2.5s"
        repeatCount="indefinite"
      />
    </rect>
    
    <rect x="130" y="25" width="40" height="45" rx="8" fill="url(#pricingGradient)" opacity="0.6">
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0,0; 0,-3; 0,0"
        dur="4s"
        repeatCount="indefinite" />
    </rect>
  </svg>
);

// انیمیشن CTA - برای بخش CTA
export const CTAAnimation = () => (
  <svg width="200" height="120" viewBox="0 0 200 120" className="absolute top-4 right-4 opacity-20">
    <defs>
      <linearGradient id="ctaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
      </linearGradient>
    </defs>
    
    {/* دکمه‌های در حال پالس */}
    <rect x="20" y="30" width="60" height="20" rx="10" fill="url(#ctaGradient)" opacity="0.8">
      <animateTransform
        attributeName="transform"
        type="scale"
        values="1; 1.05; 1"
        dur="2s"
        repeatCount="indefinite"
      />
    </rect>
    
    <rect x="100" y="35" width="50" height="15" rx="7" fill="url(#ctaGradient)" opacity="0.7">
      <animateTransform
        attributeName="transform"
        type="scale"
        values="1; 1.1; 1"
        dur="2.5s"
        repeatCount="indefinite"
      />
    </rect>
    
    {/* خطوط انرژی */}
    <path d="M10 60 Q30 50 50 60 Q70 70 90 60" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.6">
      <animate attributeName="opacity" values="0.6; 0.9; 0.6" dur="1.5s" repeatCount="indefinite" />
    </path>
    
    <path d="M110 70 Q130 60 150 70 Q170 80 190 70" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" opacity="0.6">
      <animate attributeName="opacity" values="0.6; 0.9; 0.6" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>
);
