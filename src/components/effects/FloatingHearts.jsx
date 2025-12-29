import { motion } from 'framer-motion'

const FloatingHearts = () => {
    const hearts = ['💕', '💖', '💗', '❤️', '💓', '💝', '🩷']

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {[...Array(20)].map((_, i) => {
                const heart = hearts[i % hearts.length]
                // Spawn only on left (0-20%) or right (80-100%)
                const isLeft = i % 2 === 0
                const spawnX = isLeft ? Math.random() * 20 : 80 + Math.random() * 20
                const duration = Math.random() * 10 + 15
                const delay = Math.random() * 10
                const size = Math.random() * 20 + 15

                return (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${spawnX}%`,
                            bottom: '-50px',
                            fontSize: `${size}px`,
                        }}
                        animate={{
                            y: [0, -window.innerHeight - 100],
                            x: isLeft ? [0, 40, -20, 0] : [0, -40, 20, 0], // Swerve towards center and back
                            rotate: [0, 360],
                            opacity: [0, 0.4, 0.4, 0],
                        }}
                        transition={{
                            duration: duration,
                            delay: delay,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    >
                        {heart}
                    </motion.div>
                )
            })}
        </div>
    )
}

export default FloatingHearts
