import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'

const CelebrationScene = ({ onComplete }) => {
    const [showSubtext, setShowSubtext] = useState(false)

    useEffect(() => {
        // Fire confetti
        const duration = 5000
        const end = Date.now() + duration

        const colors = ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#fcd34d', '#ffffff']

        const frame = () => {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors,
            })
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors,
            })

            if (Date.now() < end) {
                requestAnimationFrame(frame)
            }
        }

        frame()

        // Big burst at start
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.6 },
            colors: colors,
        })

        // Show subtext after main text
        const subtextTimer = setTimeout(() => setShowSubtext(true), 1500)

        // Auto-advance to gallery
        const advanceTimer = setTimeout(onComplete, 7000)

        return () => {
            clearTimeout(subtextTimer)
            clearTimeout(advanceTimer)
        }
    }, [onComplete])

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 flex flex-col items-center justify-center min-h-screen overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #ffe4e6 0%, #fecdd3 30%, #fda4af 60%, #fb7185 100%)',
            }}
        >
            {/* Floating Balloons */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-4xl md:text-6xl"
                    initial={{
                        y: '100vh',
                        x: `${(i * 8) + 5}vw`,
                        opacity: 0,
                    }}
                    animate={{
                        y: '-20vh',
                        opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                        duration: 8,
                        delay: i * 0.3,
                        ease: 'easeOut',
                    }}
                >
                    {['🎈', '🎀', '💕', '✨', '🎊', '💖'][i % 6]}
                </motion.div>
            ))}

            {/* Main Text */}
            <motion.div className="text-center z-10 px-4">
                {/* Year */}
                <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: 'spring',
                        stiffness: 200,
                        damping: 15,
                        delay: 0.2,
                    }}
                    className="mb-4"
                >
                    <span className="text-4xl md:text-6xl">🎉</span>
                </motion.div>

                {/* Happy New Year */}
                <motion.h1
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        type: 'spring',
                        stiffness: 150,
                        damping: 12,
                        delay: 0.5,
                    }}
                    className="font-serif text-responsive-2xl md:text-responsive-3xl font-bold mb-4"
                    style={{
                        background: 'linear-gradient(135deg, #be123c 0%, #e11d48 50%, #f43f5e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 0 60px rgba(225, 29, 72, 0.3)',
                    }}
                >
                    Happy New Year
                </motion.h1>

                {/* 2026 */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="relative"
                >
                    <motion.span
                        animate={{
                            textShadow: [
                                '0 0 20px rgba(251, 113, 133, 0.5)',
                                '0 0 40px rgba(251, 113, 133, 0.8)',
                                '0 0 20px rgba(251, 113, 133, 0.5)',
                            ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="font-serif text-responsive-3xl font-bold text-rose-600"
                    >
                        2026
                    </motion.span>
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.2, type: 'spring' }}
                        className="absolute -right-8 -top-4 text-4xl"
                    >
                        ❤️
                    </motion.span>
                </motion.div>

                {/* Subtext */}
                {showSubtext && (
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="mt-8 font-handwritten text-3xl md:text-4xl text-rose-700"
                    >
                        To the love of my life
                    </motion.p>
                )}

                {/* Hearts */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="mt-8 flex justify-center gap-4"
                >
                    {['💕', '💖', '💗', '💖', '💕'].map((heart, i) => (
                        <motion.span
                            key={i}
                            animate={{
                                y: [0, -10, 0],
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                duration: 1.5,
                                delay: i * 0.2,
                                repeat: Infinity,
                            }}
                            className="text-2xl md:text-3xl"
                        >
                            {heart}
                        </motion.span>
                    ))}
                </motion.div>
            </motion.div>

            {/* Continue hint */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ delay: 5, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 text-rose-600/60 text-sm"
            >
                Continuing to our memories...
            </motion.p>
        </motion.div>
    )
}

export default CelebrationScene
