export default function BackgroundEffects() {
  return (
    <>
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0, opacity: 0.4,
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
      }} />
      <div style={{
        position: 'fixed', top: '-20%', left: '-10%', width: '50%', height: '60%',
        background: 'radial-gradient(ellipse, rgba(0, 212, 255, 0.04) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
        animation: 'floatGlow 20s ease-in-out infinite',
      }} />
      <div style={{
        position: 'fixed', bottom: '-20%', right: '-10%', width: '50%', height: '60%',
        background: 'radial-gradient(ellipse, rgba(255, 107, 157, 0.03) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
        animation: 'floatGlow 25s ease-in-out infinite reverse',
      }} />
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: 4,
        background: 'linear-gradient(90deg, transparent, var(--accent-cyan), transparent)',
        opacity: 0.03, animation: 'scanline 8s linear infinite',
        pointerEvents: 'none', zIndex: 9999,
      }} />
    </>
  );
}
