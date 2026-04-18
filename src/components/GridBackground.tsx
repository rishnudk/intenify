export default function GridBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#fcfcfc]">
      {/* 7-Column Grid Lines */}
      <div className="absolute inset-0 flex">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="h-full w-[1px] bg-black/[0.20] relative"
            style={{ 
              marginLeft: i === 0 ? "0" : "calc(100% / 7 - 1px)" 
            }}
          />
        ))}
      </div>

      {/* Horizontal Box Lines - Only in side pillars or where needed */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="w-full h-[1px] bg-black/[0.20]"
            style={{ 
              marginTop: `calc(100vh / 10 * ${i})`
            }}
          />
        ))}
      </div>

      {/* Side Pillar Highlights (The "Box" design) */}
      <div className="absolute inset-0 flex justify-between">
        {/* Left Side (1.5 boxes) */}
        <div className="h-full w-[calc(1.5 * 100% / 7)] bg-gradient-to-r from-black/[0.01] to-transparent border-r border-black/5" />
        {/* Right Side (1.5 boxes) */}
        <div className="h-full w-[calc(1.5 * 100% / 7)] bg-gradient-to-l from-black/[0.01] to-transparent border-l border-black/5" />
      </div>
      
      {/* Radial Gradient Mask to clear the center text area */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,#fcfcfc_80%)]" />
      
      {/* Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-primary/5 blur-[120px] rounded-full opacity-30" />
    </div>
  );
}
