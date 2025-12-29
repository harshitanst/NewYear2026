import confetti from 'canvas-confetti'

// Romantic color palette
const romanticColors = ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#fcd34d', '#ffffff', '#e11d48', '#be123c']

/**
 * Fire a burst of confetti from both sides
 */
export const fireSideConfetti = (duration = 5000) => {
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: romanticColors,
    })
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: romanticColors,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  frame()
}

/**
 * Fire a big center burst of confetti
 */
export const fireCenterBurst = (particleCount = 100) => {
  confetti({
    particleCount,
    spread: 100,
    origin: { y: 0.6 },
    colors: romanticColors,
  })
}

/**
 * Fire heart-shaped confetti
 */
export const fireHeartConfetti = () => {
  confetti({
    particleCount: 50,
    spread: 60,
    shapes: ['circle'],
    colors: ['#f43f5e', '#e11d48', '#fb7185'],
    origin: { y: 0.7 },
    scalar: 2,
  })
}

/**
 * Fire celebration confetti (full experience)
 */
export const fireCelebration = (duration = 5000) => {
  // Initial big burst
  fireCenterBurst(100)
  
  // Continuous side confetti
  fireSideConfetti(duration)
}

/**
 * Fire confetti from a specific point
 */
export const fireFromPoint = (x, y, options = {}) => {
  confetti({
    particleCount: options.particleCount || 30,
    spread: options.spread || 60,
    origin: { x, y },
    colors: options.colors || romanticColors,
  })
}

/**
 * Fire fireworks-style confetti
 */
export const fireFireworks = () => {
  const duration = 3000
  const animationEnd = Date.now() + duration
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

  const randomInRange = (min, max) => Math.random() * (max - min) + min

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now()

    if (timeLeft <= 0) {
      return clearInterval(interval)
    }

    const particleCount = 50 * (timeLeft / duration)
    
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: romanticColors,
    })
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: romanticColors,
    })
  }, 250)
}

/**
 * Fire snow-like confetti (romantic/dreamy effect)
 */
export const fireSnowConfetti = (duration = 8000) => {
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 1,
      startVelocity: 0,
      ticks: 200,
      origin: {
        x: Math.random(),
        y: 0,
      },
      colors: ['#fecdd3', '#ffffff', '#fda4af'],
      shapes: ['circle'],
      gravity: 0.3,
      scalar: 1.5,
      drift: Math.random() - 0.5,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  frame()
}

export default {
  fireSideConfetti,
  fireCenterBurst,
  fireHeartConfetti,
  fireCelebration,
  fireFromPoint,
  fireFireworks,
  fireSnowConfetti,
  romanticColors,
}
