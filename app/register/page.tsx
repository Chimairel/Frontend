// src/app/register/page.tsx

import RegistrationCard from './RegistrationCard';
import Image from 'next/image';

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      
      {/* === BACKGROUND STRUCTURE === */}
      <div className="absolute inset-0 flex flex-col">
        
        {/* --- TOP HALF: Banner with pale red overlay --- */}
        <div className="relative h-1/2">
          <Image
            src="/images/welcome-banner.jpg"
            alt="Cordovanhon Welcome Background"
            fill
            style={{ objectFit: 'cover' }}
            priority
            className="z-0"
          />
          {/* Softer red overlay (paler tint) */}
          <div className="absolute inset-0 bg-[#a94442]/50 z-10"></div>
        </div>

        {/* --- BOTTOM HALF: Light red background --- */}
        <div className="h-1/2 bg-[#a94442]/50"></div>
      </div>

      {/* === SEAL (subtle watermark, partly hidden behind banner) === */}
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[35%] z-20 pointer-events-none"
      >
        <Image
          src="/images/cordova-seal.jpg"
          alt="Municipality Seal"
          width={700}
          height={700}
          className="opacity-[0.03] blur-[1px]"
        />
      </div>

      {/* === REGISTRATION CARD (Centered) === */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
        <RegistrationCard />
      </div>

    </div>
  );
}
