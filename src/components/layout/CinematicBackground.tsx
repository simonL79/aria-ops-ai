import React from 'react';

/** Quiet site-wide backdrop: plain midnight navy with one soft light from above. Decorative only. */
const CinematicBackground = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-background">
    <div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(110% 60% at 50% -10%, hsl(var(--secondary)) 0%, hsl(var(--background) / 0) 60%)' }}
    />
  </div>
);

export default CinematicBackground;
