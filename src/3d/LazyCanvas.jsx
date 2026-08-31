import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

/*
  LazyCanvas
  ----------
  A drop-in replacement for @react-three/fiber's <Canvas>.

  ROOT-CAUSE FIX:
  The portfolio renders several independent 3D scenes on a single page
  (Hero, About, Skills, 4x Projects, Contact). Each <Canvas> creates its own
  WebGL rendering context. Browsers only allow a limited number of live WebGL
  contexts (~8-16). Once that ceiling is hit the browser force-loses the OLDEST
  context ("Too many active WebGL contexts. Oldest context will be lost"),
  which makes earlier scenes go blank / appear to "restart" while scrolling.

  This wrapper keeps every section permanently mounted in the DOM (layout never
  shifts, nothing unmounts visually), but only holds a LIVE WebGL context while
  the scene is near the viewport. A generous rootMargin means the context is
  always created well BEFORE the scene scrolls into view and only released well
  AFTER it leaves — so the user never sees a mounted/visible scene restart.
  This caps concurrent WebGL contexts to just the 2-3 near the viewport.
*/
export default function LazyCanvas({
  children,
  className = '',
  rootMargin = '600px 0px 600px 0px',
  ...canvasProps
}) {
  const containerRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Fallback for environments without IntersectionObserver.
    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      {active && (
        <Canvas {...canvasProps}>
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
    </div>
  );
}
