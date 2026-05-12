"use client";

interface GoldenBackgroundProps {
  variant?: "default" | "warm" | "cool" | "intense";
  showOrbs?: boolean;
  showLines?: boolean;
  showGrid?: boolean;
}

export default function GoldenBackground({ 
  variant = "default",
  showOrbs = true,
  showLines = true,
  showGrid = false 
}: GoldenBackgroundProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "warm":
        return {
          background: "linear-gradient(180deg, #0D0B08 0%, #0F0D0A 30%, #0D0B08 70%, #0A0A0A 100%)",
        };
      case "cool":
        return {
          background: "linear-gradient(180deg, #0A0A0A 0%, #0D0D0D 40%, #0A0A0A 100%)",
        };
      case "intense":
        return {
          background: "radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.12) 0%, transparent 50%), linear-gradient(180deg, #0D0C0A 0%, #0A0A0A 50%, #0D0C0A 100%)",
        };
      default:
        return {
          background: "linear-gradient(180deg, #0A0A0A 0%, #0D0D0D 50%, #0A0A0A 100%)",
        };
    }
  };

  return (
    <>
      {/* Base gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={getVariantStyles()}
        aria-hidden="true"
      />

      {/* Orbes estáticos com CSS - SEM canvas */}
      {showOrbs && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div 
            className="absolute top-[10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%)",
            }}
          />
          <div 
            className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full opacity-15"
            style={{
              background: "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)",
            }}
          />
          <div 
            className="absolute top-[40%] left-[40%] w-[300px] h-[300px] rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, rgba(212,184,150,0.10) 0%, transparent 70%)",
            }}
          />
        </div>
      )}

      {/* Decorative golden lines */}
      {showLines && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div 
            className="absolute -top-[100px] -left-[100px] w-[400px] h-[1px] origin-left rotate-[35deg]"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.15), transparent)"
            }}
          />
          <div 
            className="absolute -bottom-[100px] -right-[100px] w-[400px] h-[1px] origin-right rotate-[35deg]"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.12), transparent)"
            }}
          />
        </div>
      )}

      {/* Subtle golden grid pattern */}
      {showGrid && (
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,169,110,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,169,110,0.4) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px"
          }}
          aria-hidden="true"
        />
      )}

      {/* Corner accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-[#C9A96E]/[0.08]" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-[#C9A96E]/[0.08]" />
      </div>
    </>
  );
}
