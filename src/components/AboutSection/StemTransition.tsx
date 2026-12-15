import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface StemTransitionProps {
  stemRef: React.RefObject<HTMLSpanElement>;
}

export default function StemTransition({ stemRef }: StemTransitionProps) {
  const bridge = useRef<HTMLDivElement>(null);
  const [paper, setPaper] = useState('');
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: bridge,
    offset: ['start end', 'start start'],
  });
  const scaleY = useTransform(
    scrollYProgress,
    [0, 0.12, 0.4, 0.75, 1],
    reducedMotion ? [0.48, 0.42, 0.25, 0.11, 0] : [1, 0.72, 0.28, 0.08, 0],
  );

  useLayoutEffect(() => {
    const layer = bridge.current;
    const stem = stemRef.current;
    if (!layer || !stem) return;

    // Two paper shapes leave the exact width of the red descender between them.
    const measure = () => {
      const bounds = layer.getBoundingClientRect();
      const letter = stem.getBoundingClientRect();
      const left = letter.left - bounds.left;
      const right = letter.right - bounds.left;
      const { width, height } = bounds;
      setPaper([
        `M0 0 H${left} C${left} ${height * 0.85} ${left * 0.75} ${height} 0 ${height} Z`,
        `M${width} 0 H${right} C${right} ${height * 0.85} ${right + (width - right) * 0.25} ${height} ${width} ${height} Z`,
      ].join(' '));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(layer);
    observer.observe(stem);
    document.fonts.addEventListener('loadingdone', measure);
    measure();
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [stemRef]);

  return (
    <div className="stem-transition" ref={bridge} aria-hidden="true">
      <motion.div style={{ height: '100%', scaleY, transformOrigin: 'top' }}>
        <svg width="100%" height="100%">
          <path d={paper} fill="var(--paper-white)" />
        </svg>
      </motion.div>
    </div>
  );
}
