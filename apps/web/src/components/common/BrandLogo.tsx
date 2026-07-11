"use client";

interface BrandLogoProps {
  name: string;
  className?: string;
}

/**
 * Realistic SVG brand logos - inline SVG to avoid CORS/trademark issues
 * Each logo has its authentic brand color
 */
export function BrandLogo({ name, className = "h-6" }: BrandLogoProps) {
  const lower = name.toLowerCase();

  if (lower === "apple") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#000000" aria-label="Apple">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    );
  }

  if (lower === "samsung") {
    return (
      <svg viewBox="0 0 120 24" className={className} aria-label="Samsung">
        <text x="0" y="18" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="14" fill="#1428A0" letterSpacing="-0.5">SAMSUNG</text>
      </svg>
    );
  }

  if (lower === "dell") {
    return (
      <svg viewBox="0 0 60 24" className={className} aria-label="Dell">
        <text x="0" y="18" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="16" fill="#0076CE" letterSpacing="-1">DELL</text>
      </svg>
    );
  }

  if (lower === "asus") {
    return (
      <svg viewBox="0 0 60 24" className={className} aria-label="Asus">
        <text x="0" y="18" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="15" fill="#0033A0" letterSpacing="-0.5">ASUS</text>
      </svg>
    );
  }

  if (lower === "lenovo") {
    return (
      <svg viewBox="0 0 80 24" className={className} aria-label="Lenovo">
        <text x="0" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="#E2231A" letterSpacing="0.5">Lenovo</text>
      </svg>
    );
  }

  if (lower === "msi") {
    return (
      <svg viewBox="0 0 40 24" className={className} aria-label="MSI">
        <rect x="0" y="4" width="40" height="16" rx="2" fill="#000000"/>
        <text x="20" y="16" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="11" fill="#FF0000" textAnchor="middle">MSI</text>
      </svg>
    );
  }

  if (lower === "logitech") {
    return (
      <svg viewBox="0 0 90 24" className={className} aria-label="Logitech">
        <text x="0" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="#00B8FC" letterSpacing="-0.3">logitech</text>
      </svg>
    );
  }

  if (lower === "jbl") {
    return (
      <svg viewBox="0 0 50 24" className={className} aria-label="JBL">
        <circle cx="12" cy="12" r="10" fill="#FF6600"/>
        <text x="25" y="17" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="11" fill="#FF6600" letterSpacing="-0.5">JBL</text>
      </svg>
    );
  }

  if (lower === "sony") {
    return (
      <svg viewBox="0 0 50 24" className={className} aria-label="Sony">
        <text x="0" y="18" fontFamily="Times New Roman, serif" fontStyle="italic" fontWeight="700" fontSize="16" fill="#000000" letterSpacing="-1">SONY</text>
      </svg>
    );
  }

  if (lower === "acer") {
    return (
      <svg viewBox="0 0 50 24" className={className} aria-label="Acer">
        <text x="0" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="14" fill="#5F249F" letterSpacing="-0.5">acer</text>
      </svg>
    );
  }

  if (lower === "hp") {
    return (
      <svg viewBox="0 0 40 24" className={className} aria-label="HP">
        <circle cx="9" cy="12" r="9" fill="#0096D6"/>
        <text x="21" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="14" fill="#0096D6" letterSpacing="-0.5">HP</text>
      </svg>
    );
  }

  if (lower === "xiaomi") {
    return (
      <svg viewBox="0 0 70 24" className={className} aria-label="Xiaomi">
        <rect x="0" y="2" width="20" height="20" rx="10" fill="#FF6900"/>
        <text x="24" y="17" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="12" fill="#000000" letterSpacing="-0.3">Xiaomi</text>
      </svg>
    );
  }

  // Fallback
  return (
    <span className={className + " font-bold text-foreground text-xs"}>{name}</span>
  );
}