interface StarGlowGradientProps {
  id: string;
  color: string;
}

/** A soft radial fade in a constellation's accent colour. Place inside an SVG. */
export function StarGlowGradient({ id, color }: StarGlowGradientProps) {
  return (
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={0.55} />
        <stop offset="35%" stopColor={color} stopOpacity={0.18} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
  );
}

interface StarGlowProps {
  gradientId: string;
  radius: number;
}

/** The halo drawn behind a star. Its strength is controlled in CSS. */
export function StarGlow({ gradientId, radius }: StarGlowProps) {
  return <circle className="star__glow" r={radius} fill={`url(#${gradientId})`} />;
}
