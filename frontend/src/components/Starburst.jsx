import { motion, useReducedMotion } from 'framer-motion'

export default function Starburst({
  size = 48,
  className = '',
  delay = 0.2,
  ariaHidden = true,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
      initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4, rotate: -15 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.65,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: 8 }}
    >
      <path
        d="M50 0C53.5 31.5 68.5 46.5 100 50C68.5 53.5 53.5 68.5 50 100C46.5 68.5 31.5 53.5 0 50C31.5 46.5 46.5 31.5 50 0Z"
        fill="#F3EBD8"
      />
    </motion.svg>
  )
}
