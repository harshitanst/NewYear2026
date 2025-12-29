import { motion } from 'framer-motion'

const Sparkles = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {[...Array(25)].map((_, i) => {
                const x = Math.random() * 100
                const y = Math.random() * 100
                const duration = Math.random() * 2 + 1
                const delay = Math.random() * 3
                const size = Math.random() * 15 + 10

                return (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            fontSize: `${size}px`,
                        }}
                        animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: duration,
                            delay: delay,
                            repeat: Infinity,
                            repeatDelay: Math.random() * 2,
                        }}
                    >
                        ✨
                    </motion.div>
                )
            })}
        </div>
    )
}

export default Sparkles
