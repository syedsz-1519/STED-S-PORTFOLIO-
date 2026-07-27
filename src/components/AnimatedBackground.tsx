import React from 'react';

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none print:hidden">
      {/* Soft gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent opacity-60" />

      {/* Glow Orb 1 - Top Left */}
      <div 
        className="absolute top-[5%] -left-[10%] w-[450px] h-[450px] md:w-[600px] md:h-[600px] rounded-full bg-primary/[0.04] blur-[100px] md:blur-[140px] animate-drift-1" 
        style={{ transformOrigin: 'center center' }}
      />

      {/* Glow Orb 2 - Top Right / Middle */}
      <div 
        className="absolute top-[25%] -right-[10%] w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full bg-indigo-500/[0.035] blur-[90px] md:blur-[120px] animate-drift-2" 
        style={{ transformOrigin: '30% 70%' }}
      />

      {/* Glow Orb 3 - Bottom Right */}
      <div 
        className="absolute bottom-[10%] -right-[5%] w-[500px] h-[500px] md:w-[650px] md:h-[650px] rounded-full bg-cyan-500/[0.03] blur-[110px] md:blur-[150px] animate-drift-3" 
        style={{ transformOrigin: '80% 20%' }}
      />

      {/* Glow Orb 4 - Bottom Left */}
      <div 
        className="absolute bottom-[20%] -left-[10%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-emerald-500/[0.025] blur-[80px] md:blur-[110px] animate-drift-1" 
        style={{ transformOrigin: '40% 40%' }}
      />

      {/* Ambient Grid overlay that pulses slightly */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(27,79,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] md:bg-[size:32px_32px] opacity-70 animate-pulse-subtle" />
    </div>
  );
}
