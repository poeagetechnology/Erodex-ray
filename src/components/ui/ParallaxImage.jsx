import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxImage({ src, alt, position = 'center', className = '', strength = 9, decorative = false, ...rest }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.img
        src={src}
        alt={decorative ? '' : alt}
        aria-hidden={decorative || undefined}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: position, y: reduceMotion ? 0 : y, scale: reduceMotion ? 1 : 1.18 }}
        {...rest}
      />
    </div>
  );
}
