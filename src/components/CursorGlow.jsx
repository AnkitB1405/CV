import { useEffect, useRef } from 'react';

/* Page-wide cursor underglow. The hero used to own a local copy of this; it now
   lives at the app root as a single fixed layer behind every section (-z-10), so
   the light passes *under* the content rather than hazing over the text.
   Pointer devices only, and off entirely under reduced-motion. */
const CursorGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noHover = window.matchMedia('(hover: none)').matches;

    if (noMotion || noHover || !glow) {
      return undefined;
    }

    let frame = 0;
    let x = 0;
    let y = 0;
    let lit = false;

    // Coalesce to one paint per frame: mousemove fires far faster than the
    // compositor can redraw a 64px blur, and transform keeps this off the
    // layout path entirely.
    const paint = () => {
      frame = 0;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      glow.style.opacity = lit ? '1' : '0';
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(paint);
      }
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      // The nav bar is deliberately excluded. It carries its own backdrop blur,
      // and light bleeding up through that reads as a smudge, not a glow.
      // Matched by the explicit hook, NOT by tag: SectionTitle renders a
      // <header> per section, so closest('header') would dim the light over
      // every section heading on the page.
      lit = !event.target?.closest?.('[data-site-nav]');
      schedule();
    };

    const onLeave = () => {
      lit = false;
      schedule();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-72 w-72 rounded-full opacity-0 blur-3xl transition-opacity duration-500 will-change-transform"
        style={{ background: 'radial-gradient(circle, var(--cursor-glow), transparent 70%)' }}
      />
    </div>
  );
};

export default CursorGlow;
