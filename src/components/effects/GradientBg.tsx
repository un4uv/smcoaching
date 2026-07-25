type GradientBgProps = {
  position?: "top" | "bottom" | "center"
  color?: string
  opacity?: string
}

export function GradientBg({
  position = "center",
  color = "rgba(139,92,246,0.05)",
  opacity = "60%",
}: GradientBgProps) {
  const positions = {
    top: "ellipse at 50% 0%",
    bottom: "ellipse at 50% 100%",
    center: "ellipse at 50% 50%",
  }

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(${positions[position]}, ${color} 0%, transparent ${opacity})`,
      }}
    />
  )
}
