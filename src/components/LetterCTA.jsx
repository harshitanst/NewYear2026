import { motion } from 'framer-motion'

const LetterCTA = ({ onOpenLetter }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 min-h-screen flex flex-col items-center justify-center"
            style={{
                background: 'linear-gradient(135deg, #fdf4f5 0%, #ffe4e6 30%, #fecdd3 60%, #fda4af 100%)',
            }}
        >
            {/* Decorative Text */}
            <motion.p
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-handwritten text-2xl md:text-3xl text-rose-600/80 mb-8 text-center px-4"
            >
                I have something special for you...
            </motion.p>

            {/* Heart Button Container */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                    delay: 0.6,
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                }}
                onClick={onOpenLetter}
                className="relative group cursor-pointer"
            >

                {/* Heart Shape Container */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1, 1.15, 1],
                    }}
                    transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="relative"
                >
                    {/* Heart SVG Background */}
                    <svg
                        viewBox="0 0 32 29.6"
                        className="w-40 h-36 md:w-52 md:h-48"
                    >
                        <defs>
                            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#f43f5e" />
                                <stop offset="50%" stopColor="#e11d48" />
                                <stop offset="100%" stopColor="#be123c" />
                            </linearGradient>
                        </defs>
                        <path
                            fill="url(#heartGradient)"
                            d="M23.6,0c-3.4,0-6.4,1.8-8,4.6C14,1.8,11,0,7.6,0C3.4,0,0,3.4,0,7.6c0,8.5,15.6,22,15.6,22s15.6-13.5,15.6-22C31.2,3.4,27.8,0,23.6,0z"
                        />
                    </svg>

                    {/* Text Overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <motion.span
                            animate={{ y: [0, -3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="text-3xl md:text-4xl mb-1"
                        >
                            💌
                        </motion.span>
                        <span className="font-serif text-sm md:text-base font-medium tracking-wide">
                            Read My
                        </span>
                        <span className="font-handwritten text-xl md:text-2xl">
                            Letter
                        </span>
                    </div>
                </motion.div>

                {/* Sparkles around heart */}
                {[...Array(6)].map((_, i) => (
                    <motion.span
                        key={i}
                        className="absolute text-lg"
                        style={{
                            left: `${50 + 60 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                            top: `${50 + 60 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                        }}
                        animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 1.5,
                            delay: i * 0.25,
                            repeat: Infinity,
                        }}
                    >
                        ✨
                    </motion.span>
                ))}
            </motion.button>

            {/* Hint Text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-12 text-rose-500/60 text-sm font-light"
            >
                Tap the heart to open
            </motion.p>

            {/* Floating Hearts */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-2xl pointer-events-none"
                    style={{
                        left: `${20 + i * 15}%`,
                        bottom: '-20px',
                    }}
                    animate={{
                        y: [0, -window.innerHeight - 100],
                        x: [0, Math.sin(i) * 50],
                        opacity: [0, 1, 1, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 8,
                        delay: i * 1.5,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                >
                    💕
                </motion.div>
            ))}
        </motion.div>
    )
}

export default LetterCTA
