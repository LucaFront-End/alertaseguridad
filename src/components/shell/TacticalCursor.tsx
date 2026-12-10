import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function TacticalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest('[data-cursor]') as HTMLElement | null;
      const label = cursorHost?.getAttribute('data-cursor') ?? '';
      setCursorLabel(label);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Crisp optical center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.65 : 1,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-1.5 w-1.5 bg-[#DF3733]" />
      </motion.div>

      {/* Lagged architectural reticle bracket */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: hasLabel ? 92 : 34,
          height: hasLabel ? 34 : 34,
          scale: isPressed ? 0.9 : 1,
          borderColor: hasLabel ? '#DF3733' : 'rgba(247, 245, 228, 0.45)',
          backgroundColor: hasLabel ? 'rgba(23, 2, 4, 0.85)' : 'rgba(23, 2, 4, 0)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border backdrop-blur-[1px]"
      >
        {/* Corner ticks */}
        <span className="absolute -top-0.5 -left-0.5 h-1.5 w-1.5 border-t border-l border-[#DF3733]" />
        <span className="absolute -right-0.5 -bottom-0.5 h-1.5 w-1.5 border-r border-b border-[#DF3733]" />
        {hasLabel && (
          <span className="font-hud text-[10px] font-medium tracking-[0.22em] text-[#F7F5E4] uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
