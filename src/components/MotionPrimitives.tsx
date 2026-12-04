import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  immediate = false,
  className = '',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y, rotateX: 5 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformPerspective: 1100 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 1100 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollDepth3DProps {
  children: ReactNode;
  className?: string;
  depth?: 'subtle' | 'medium' | 'deep';
}

/**
 * Bidirectional scroll-driven 3D emergence container.
 * Responds smoothly when scrolling both downward and upward with realistic perspective depth.
 */
export function ScrollDepth3D({
  children,
  className = '',
  depth = 'medium',
}: ScrollDepth3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  const tiltIn = depth === 'deep' ? 9 : depth === 'subtle' ? 4 : 6.5;
  const tiltOut = depth === 'deep' ? -5 : depth === 'subtle' ? -2.5 : -4;
  const yIn = depth === 'deep' ? 42 : depth === 'subtle' ? 20 : 30;
  const yOut = depth === 'deep' ? -22 : depth === 'subtle' ? -10 : -14;
  const scaleIn = depth === 'deep' ? 0.93 : depth === 'subtle' ? 0.97 : 0.95;

  const rotateX = useTransform(
    smoothProgress,
    [0, 0.26, 0.78, 1],
    [tiltIn, 0, 0, tiltOut]
  );
  const y = useTransform(smoothProgress, [0, 0.28, 0.78, 1], [yIn, 0, 0, yOut]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    [scaleIn, 1, 1, 0.985]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.16, 0.88, 1],
    [0.42, 1, 1, 0.78]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`perspective-stage ${className}`}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformPerspective: 1200,
          transformOrigin: 'center center',
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareTone?: 'gold' | 'purple';
}

/**
 * Interactive 3D perspective hover card with subtle spring tilt and champagne-gold specular sheen.
 * Automatically degrades cleanly on touch devices and reduced-motion preferences.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 5.5,
  glareTone = 'gold',
}: TiltCard3DProps) {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.4 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 26 });

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${
    glareTone === 'gold'
      ? 'rgba(229, 199, 107, 0.22)'
      : 'rgba(196, 167, 245, 0.2)'
  }, transparent 68%)`;

  if (shouldReduceMotion || !canHover) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{
          background: glareBg,
          opacity: smoothGlareOpacity,
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </motion.div>
  );
}

interface LineRevealProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function LineReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: LineRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformPerspective: 1000 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: 7 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RuleRevealProps {
  delay?: number;
  immediate?: boolean;
  tone?: 'lavender' | 'purple' | 'gold';
  className?: string;
}

export function PurpleRuleReveal({
  delay = 0,
  immediate = false,
  tone = 'gold',
  className = '',
}: RuleRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const barColor =
    tone === 'purple'
      ? 'bg-gradient-to-r from-[#6D28D9] via-[#D4AF37] to-transparent'
      : tone === 'lavender'
      ? 'bg-gradient-to-r from-[#E5C76B] via-[#C4A7F5] to-transparent'
      : 'bg-gradient-to-r from-transparent via-[#E5C76B] to-transparent';

  if (shouldReduceMotion) {
    return <div className={`h-px ${barColor} ${className}`} />;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`h-px ${barColor} origin-left rtl:origin-right ${className}`}
      />
    );
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`h-px ${barColor} origin-left rtl:origin-right ${className}`}
    />
  );
}

interface ImageCurtainProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function ImageCurtain({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: ImageCurtainProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ clipPath: 'inset(0 0 12% 0)', opacity: 0.7, scale: 1.04 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, scale: 1 }}
        transition={{
          duration: 0.95,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 10% 0)', opacity: 0.72, scale: 1.04 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxMediaProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxMedia({
  children,
  offset = 24,
  className = '',
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Multi-layer Moroccan geometric gold & lavender parallax depth layer.
 */
export function FloatingLattice3D({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { y }}
        className="absolute -inset-12 moroccan-lattice-purple animate-lattice-drift opacity-90"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(196,167,245,0.12),transparent_55%)]" />
    </div>
  );
}

export function PurpleDivider({
  className = '',
  tone = 'gold',
}: {
  className?: string;
  tone?: 'gold' | 'purple';
}) {
  const line =
    tone === 'purple'
      ? 'via-[#6D28D9]/45 to-[#D4AF37]/75'
      : 'via-[#D4AF37]/45 to-[#E5C76B]/85';
  const diamond =
    tone === 'purple' ? 'border-[#6D28D9] bg-[#D4AF37]/20' : 'border-[#E5C76B] bg-[#D4AF37]/25';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 bg-gradient-to-r from-transparent ${line}`} />
      <span className={`w-2.5 h-2.5 rotate-45 border ${diamond}`} />
      <span className={`h-px flex-1 bg-gradient-to-l from-transparent ${line}`} />
    </div>
  );
}
