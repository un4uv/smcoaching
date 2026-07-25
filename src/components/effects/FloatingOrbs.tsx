export function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute w-64 h-64 rounded-full"
        style={{
          top: "20%",
          left: "10%",
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-48 h-48 rounded-full"
        style={{
          top: "60%",
          right: "15%",
          background: "radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "float 10s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full"
        style={{
          bottom: "10%",
          left: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "float 12s ease-in-out infinite 2s",
        }}
      />
    </div>
  )
}
