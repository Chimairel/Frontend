import ForgotPasswordCard from './ForgotPasswordCard';
import Image from 'next/image';

export default function ForgotPasswordPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* === BACKGROUND STRUCTURE === */}
      <div className="absolute inset-0 flex flex-col">
        <div className="relative h-1/2">
          <Image
            src="/images/welcome-banner.jpg"
            alt="Cordovanhon Welcome Background"
            fill
            style={{ objectFit: 'cover' }}
            priority
            className="z-0"
          />
          <div className="absolute inset-0 bg-[#a94442]/50 z-10"></div>
        </div>
        <div className="h-1/2 bg-[#a94442]/50"></div>
      </div>

      {/* === SEAL WATERMARK === */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[35%] z-20 pointer-events-none">
        <Image
          src="/images/cordova-seal.jpg"
          alt="Municipality Seal"
          width={700}
          height={700}
          className="opacity-[0.03] blur-[1px]"
        />
      </div>

      {/* === FORGOT PASSWORD CARD === */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
        <ForgotPasswordCard />
      </div>
    </div>
  );
}
