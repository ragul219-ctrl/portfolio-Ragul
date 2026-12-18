import { MouseEvent, ReactNode, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ContactButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function ContactButton({
  label = "CONTACT ME",
  href,
  onClick,
  type = "button",
  variant = "primary",
  icon,
  className = "",
  disabled = false,
}: ContactButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.6 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawX.set((event.clientX - centerX) * 0.22);
    rawY.set((event.clientY - centerY) * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles =
    variant === "primary"
      ? "bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-[0_0_28px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.55)] border border-white/20"
      : "bg-white/[0.04] text-white border border-white/15 hover:border-violet-400/50 hover:bg-white/[0.08]";

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2.5">
      <span>{label}</span>
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight className="h-3.5 w-3.5" />}
      </span>
    </span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {href ? (
        <a
          href={href}
          className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${baseStyles}`}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${baseStyles}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
