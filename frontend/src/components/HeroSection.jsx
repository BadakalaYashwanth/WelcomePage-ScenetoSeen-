import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Starburst from './Starburst'
import SceneToSeenLogo from './SceneToSeenLogo'

const HOLD_MS = 3200
const SPIN_MS = 1400

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const [showLogo, setShowLogo] = useState(false)
  const [rotationY, setRotationY] = useState(0)

  useEffect(() => {
    if (shouldReduceMotion) return undefined

    let isCancelled = false
    const timers = []

    const runSequence = (currentlyLogo, currentAngle) => {
      // Hold current face for at least 3 seconds
      const holdTimer = setTimeout(() => {
        if (isCancelled) return

        // Rotate 360 degrees like a globe
        const nextAngle = currentlyLogo ? currentAngle - 360 : currentAngle + 360
        setRotationY(nextAngle)

        // Swap face at the midpoint of the 360-degree turn
        const swapTimer = setTimeout(() => {
          if (isCancelled) return
          const nextFace = !currentlyLogo
          setShowLogo(nextFace)

          // Wait for the second half of the spin, then hold again
          const finishTimer = setTimeout(() => {
            if (!isCancelled) {
              runSequence(nextFace, nextAngle)
            }
          }, SPIN_MS / 2)
          timers.push(finishTimer)
        }, SPIN_MS / 2)

        timers.push(swapTimer)
      }, HOLD_MS)

      timers.push(holdTimer)
    }

    runSequence(false, 0)

    return () => {
      isCancelled = true
      timers.forEach(clearTimeout)
    }
  }, [shouldReduceMotion])

  return (
    <section id="hero" className="w-100 py-4 py-md-5 position-relative">
      <div className="container">
        <div className="row justify-content-center align-items-center perspective-stage">
          <div className="col-12 col-lg-10 text-center">
            <motion.div
              animate={shouldReduceMotion ? { rotateY: 0 } : { rotateY: rotationY }}
              transition={{
                duration: SPIN_MS / 1000,
                ease: [0.45, 0.05, 0.55, 0.95],
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {showLogo ? (
                <div className="py-2 py-md-3 d-flex justify-content-center">
                  <SceneToSeenLogo />
                </div>
              ) : (
                <div className="position-relative py-3 py-md-4">
                  {/* Centerpiece 3D Extruded Headline */}
                  <div className="position-relative my-2 my-md-3">
                    <h1 className="font-display hero-title text-3d-extruded m-0">
                      <span className="d-block">COMING</span>
                      <span className="d-block">SOON</span>
                    </h1>

                    {/* Cursive Script Accent */}
                    <div className="d-flex justify-content-center justify-content-md-end pe-md-5 mt-n2 mt-md-n3">
                      <span className="font-script hero-script">Stay Tuned</span>
                    </div>

                    {/* Mid-left Starburst */}
                    <div className="position-absolute start-0 bottom-0 translate-middle-y ms-2 ms-md-4 d-none d-sm-block">
                      <Starburst size={56} delay={0.35} />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
