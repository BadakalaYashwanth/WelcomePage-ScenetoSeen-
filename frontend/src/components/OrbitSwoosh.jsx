import { motion, useReducedMotion } from 'framer-motion'

export default function OrbitSwoosh({ className = '' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`img-fluid ${className}`}
      aria-hidden="true"
    >
      {/* Curved orbit swoosh path */}
      <motion.path
        d="M 45 78 C 40 35, 165 28, 255 68 C 305 90, 300 120, 240 126"
        stroke="#F3EBD8"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.92 }}
        transition={{
          pathLength: { duration: shouldReduceMotion ? 0 : 1.1, delay: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: shouldReduceMotion ? 0 : 0.3, delay: shouldReduceMotion ? 0 : 0.35 },
        }}
      />

      {/* Large four-pointed starburst */}
      <motion.path
        d="M150 5C153 30 165 42 190 45C165 48 153 60 150 85C147 60 135 48 110 45C135 42 147 30 150 5Z"
        fill="#F3EBD8"
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
        style={{ transformOrigin: '150px 45px' }}
      />

      {/* Small trailing starburst */}
      <motion.path
        d="M45 64C46.5 73 51 77.5 60 79C51 80.5 46.5 85 45 94C43.5 85 39 80.5 30 79C39 77.5 43.5 73 45 64Z"
        fill="#F3EBD8"
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.55 }}
        style={{ transformOrigin: '45px 79px' }}
      />
    </svg>
  )
}
