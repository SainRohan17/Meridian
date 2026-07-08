import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center px-4 relative overflow-hidden">

      <div className="sn-bg" />

      <div className="absolute w-[700px] h-[700px] -top-56 -left-56 bg-gradient-to-br from-[#06B6D4]/20 to-transparent rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] -bottom-48 -right-48 bg-gradient-to-tl from-[#2563EB]/25 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <svg
        viewBox="0 0 800 600"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M800 200 C 600 200, 400 400, 0 450" stroke="#06B6D4" strokeWidth="80" fill="none" />
        <path d="M800 280 C 580 280, 350 460, 0 520" stroke="#2563EB" strokeWidth="60" fill="none" />
      </svg>

      <div className="relative z-10 w-full max-w-[420px] card rounded-2xl p-8">
        {children}
      </div>
    </div>
  );
}
