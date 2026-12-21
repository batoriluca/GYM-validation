// Full-screen film-grain texture layered over every page.
export default function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="grain-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: 0.025,
        backgroundImage: 'url(/img/grain.png)',
        backgroundRepeat: 'repeat',
        backgroundSize: '100px 100px',
      }}
    />
  )
}
