import { useRef, useState, useEffect, useCallback } from 'react'

/**
 * Custom hook for audio management
 * @param {string} src - Audio source URL
 * @param {Object} options - Configuration options
 * @param {number} options.volume - Initial volume (0-1)
 * @param {boolean} options.loop - Whether to loop the audio
 */
const useAudio = (src, options = {}) => {
  const { volume = 0.5, loop = true } = options
  
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentVolume, setCurrentVolume] = useState(volume)

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = loop
    audio.volume = volume
    audio.preload = 'auto'

    audio.addEventListener('canplaythrough', () => {
      setIsLoaded(true)
    })

    audio.addEventListener('ended', () => {
      if (!loop) {
        setIsPlaying(false)
      }
    })

    audio.addEventListener('play', () => setIsPlaying(true))
    audio.addEventListener('pause', () => setIsPlaying(false))

    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [src, loop, volume])

  // Play audio
  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.log('Audio play failed:', error)
      })
    }
  }, [])

  // Pause audio
  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [])

  // Toggle play/pause
  const toggle = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  // Set volume
  const setVolume = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume))
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume
      setCurrentVolume(clampedVolume)
    }
  }, [])

  // Fade in
  const fadeIn = useCallback((duration = 1000) => {
    if (audioRef.current) {
      audioRef.current.volume = 0
      play()
      
      const startTime = Date.now()
      const targetVolume = currentVolume
      
      const fade = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        if (audioRef.current) {
          audioRef.current.volume = progress * targetVolume
        }
        
        if (progress < 1) {
          requestAnimationFrame(fade)
        }
      }
      
      requestAnimationFrame(fade)
    }
  }, [play, currentVolume])

  // Fade out
  const fadeOut = useCallback((duration = 1000) => {
    if (audioRef.current) {
      const startVolume = audioRef.current.volume
      const startTime = Date.now()
      
      const fade = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        if (audioRef.current) {
          audioRef.current.volume = startVolume * (1 - progress)
        }
        
        if (progress < 1) {
          requestAnimationFrame(fade)
        } else {
          pause()
          if (audioRef.current) {
            audioRef.current.volume = startVolume
          }
        }
      }
      
      requestAnimationFrame(fade)
    }
  }, [pause])

  return {
    play,
    pause,
    toggle,
    setVolume,
    fadeIn,
    fadeOut,
    isPlaying,
    isLoaded,
    volume: currentVolume,
  }
}

export default useAudio
