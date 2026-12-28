import { MotionConfig } from 'framer-motion'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-texture min-vh-100 d-flex flex-column justify-content-center">
        <main className="flex-grow-1 d-flex align-items-center">
          <HeroSection />
        </main>
      </div>
    </MotionConfig>
  )
}
