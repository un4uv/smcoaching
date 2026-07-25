export function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, rgba(96,165,250,0.05) 40%, transparent 70%)",
          animation: "aurora 20s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-[-30%] right-[-20%] w-[60%] h-[60%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(96,165,250,0.1) 0%, rgba(139,92,246,0.05) 40%, transparent 70%)",
          animation: "aurora 25s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[10%] w-[50%] h-[50%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.08) 0%, transparent 60%)",
          animation: "aurora 30s ease-in-out infinite",
        }}
      />
    </div>
  )
}
