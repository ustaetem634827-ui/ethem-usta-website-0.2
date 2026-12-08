import { useState } from 'react';
import { Flame } from 'lucide-react';
import type { DishArtType } from '../data/bakeryData';

export function WheatHeartMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 41C24 41 9 32.5 9 19.5C9 14.2 13 10 18 10C21.1 10 23.3 11.7 24 13.8C24.7 11.7 26.9 10 30 10C35 10 39 14.2 39 19.5C39 24.5 36.2 29.1 32.5 33"
        stroke="#D4963A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 31L33 13"
        stroke="#E5B057"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23 19C21.5 16.5 22 13.5 24 11.5C26 13.5 26.5 16.5 25 19"
        fill="#D4963A"
      />
      <path
        d="M28 24C25.5 22.5 24.5 19.8 25.5 17C28.3 17.5 30.2 19.8 29.5 22.5"
        fill="#E5B057"
      />
      <path
        d="M21 26C18.5 24.5 17.5 21.8 18.5 19C21.3 19.5 23.2 21.8 22.5 24.5"
        fill="#C98A2C"
      />
    </svg>
  );
}

export function HeroOvenVisual({
  cropClass = 'w-full h-full object-cover object-center',
  alt = 'Anadolu Fırın taş fırın ateşi ve çıtır lahmacun',
}: {
  cropClass?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#231813] via-[#17100C] to-[#2C1A12] flex flex-col items-center justify-center p-8 text-center">
        <Flame className="w-10 h-10 text-[#D4963A] mb-3" />
        <p className="font-display text-xl text-[#F7F3EC]">420°C Meşe Odunu Taş Fırın</p>
        <p className="text-sm text-[#C7BBAE] mt-1">Günlük taze hamur · Aydın Efeler</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#16100C]">
      <img
        src="/assets/hero-bg.png"
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`select-none ${cropClass}`}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0B]/60 via-transparent to-[#120E0B]/15"
        aria-hidden="true"
      />
    </div>
  );
}

export function DishIllustration({ type }: { type: DishArtType }) {
  switch (type) {
    case 'lahmacun':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="#F5EDE2" stroke="#DECBB4" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="20" fill="#B63A26" />
          <circle cx="25" cy="27" r="2.2" fill="#E39D4C" />
          <circle cx="36" cy="24" r="2" fill="#4E7A44" />
          <circle cx="38" cy="36" r="2.4" fill="#E39D4C" />
          <circle cx="27" cy="38" r="1.8" fill="#4E7A44" />
          <circle cx="32" cy="31" r="2" fill="#F2C88B" />
        </svg>
      );
    case 'pide-kiymali':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M10 32C18 19 46 19 54 32C46 45 18 45 10 32Z"
            fill="#E3BA7D"
            stroke="#B6803B"
            strokeWidth="1.5"
          />
          <path d="M16 32C22 23 42 23 48 32C42 41 22 41 16 32Z" fill="#8C3625" />
          <circle cx="27" cy="31" r="1.8" fill="#4E7A44" />
          <circle cx="37" cy="33" r="1.8" fill="#4E7A44" />
          <circle cx="32" cy="29" r="1.6" fill="#D97236" />
        </svg>
      );
    case 'pide-kusbasili':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M10 32C18 18 46 18 54 32C46 46 18 46 10 32Z"
            fill="#E3BA7D"
            stroke="#B6803B"
            strokeWidth="1.5"
          />
          <path d="M16 32C22 23 42 23 48 32C42 41 22 41 16 32Z" fill="#F4C96B" />
          <rect x="23" y="29" width="5" height="5" rx="1.2" fill="#7D2A1F" />
          <rect x="31" y="28" width="5" height="5" rx="1.2" fill="#7D2A1F" />
          <rect x="37" y="31" width="4.5" height="4.5" rx="1.2" fill="#7D2A1F" />
          <circle cx="29" cy="35" r="1.6" fill="#4E7A44" />
        </svg>
      );
    case 'pide-peynirli':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M10 32C18 19 46 19 54 32C46 45 18 45 10 32Z"
            fill="#E3BA7D"
            stroke="#B6803B"
            strokeWidth="1.5"
          />
          <path d="M16 32C22 24 42 24 48 32C42 40 22 40 16 32Z" fill="#FAF2DE" />
          <path d="M23 31C26 28 29 34 33 30C36 28 39 33 42 31" stroke="#44733B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'lavas':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="35" rx="22" ry="13" fill="#EBD0A4" stroke="#B6803B" strokeWidth="1.5" />
          <ellipse cx="32" cy="30" rx="21" ry="12" fill="#F4DFBA" stroke="#C5914B" strokeWidth="1.5" />
          <circle cx="24" cy="29" r="1.8" fill="#A66B2B" />
          <circle cx="35" cy="26" r="1.4" fill="#A66B2B" />
          <circle cx="40" cy="32" r="2" fill="#A66B2B" />
        </svg>
      );
    case 'ayran':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M20 20H42L39 49C39 50.5 37.8 52 36 52H26C24.2 52 23 50.5 23 49L20 20Z"
            fill="#B5653B"
            stroke="#874321"
            strokeWidth="1.6"
          />
          <path d="M42 25H47C49.2 25 51 26.8 51 29V36C51 38.2 49.2 40 47 40H40.5" stroke="#874321" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="31" cy="20" rx="11.5" ry="4" fill="#FDFBF7" stroke="#E2D7C8" strokeWidth="1.2" />
          <circle cx="28" cy="19.5" r="1.2" fill="#D6C6B2" />
          <circle cx="34" cy="20.5" r="1" fill="#D6C6B2" />
        </svg>
      );
    case 'tahinli':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#E3BA7D" stroke="#B6803B" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="18" fill="#C4873E" />
          <path d="M22 28C26 24 38 24 42 28M22 36C27 40 37 40 42 36" stroke="#7A491D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="29" cy="32" r="2.2" fill="#593312" />
          <circle cx="36" cy="31" r="2" fill="#593312" />
        </svg>
      );
  }
}
