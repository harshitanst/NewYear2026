import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import IntroScreen from './components/IntroScreen'
import CelebrationScene from './components/CelebrationScene'
import PhotoGallery from './components/PhotoGallery'
import LetterCTA from './components/LetterCTA'
import LetterPage from './components/LetterPage'
import FloatingHearts from './components/effects/FloatingHearts'
import ParticleBackground from './components/effects/ParticleBackground'

import useAudio from './hooks/useAudio'

function App() {
  const [currentSection, setCurrentSection] = useState('intro') // intro, celebration, gallery, letter-cta, letter
  const { toggle, isPlaying, fadeIn } = useAudio('/music/romantic-music.mp3', { volume: 0.5, loop: true })

  const startExperience = () => {
    fadeIn(2000)
    setCurrentSection('celebration')
  }

  const goToGallery = () => {
    setCurrentSection('gallery')
  }

  const goToLetterCTA = () => {
    setCurrentSection('letter-cta')
  }

  const goToLetter = () => {
    setCurrentSection('letter')
  }

  const restartExperience = () => {
    setCurrentSection('intro')
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Effects - Always visible after intro */}
      {currentSection !== 'intro' && (
        <>
          <ParticleBackground />
          <FloatingHearts />
        </>
      )}

      {/* Sections */}
      <AnimatePresence mode="wait">
        {currentSection === 'intro' && (
          <IntroScreen key="intro" onStart={startExperience} />
        )}

        {currentSection === 'celebration' && (
          <CelebrationScene key="celebration" onComplete={goToGallery} />
        )}

        {currentSection === 'gallery' && (
          <PhotoGallery key="gallery" onComplete={goToLetterCTA} />
        )}

        {currentSection === 'letter-cta' && (
          <LetterCTA key="letter-cta" onOpenLetter={goToLetter} />
        )}

        {currentSection === 'letter' && (
          <LetterPage key="letter" onRestart={restartExperience} />
        )}
      </AnimatePresence>

      {/* Audio Control - Shows after intro */}
      {currentSection !== 'intro' && (
        <button
          onClick={toggle}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform duration-300"
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? '🎵' : '🔇'}
        </button>
      )}
    </div>
  )
}

export default App
