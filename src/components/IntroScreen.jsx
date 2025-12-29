import { motion } from 'framer-motion'

const IntroScreen = ({ onStart }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center min-h-screen"
            style={{
                background: 'linear-gradient(135deg, rgba(255, 228, 230, 0.95) 0%, rgba(253, 164, 175, 0.9) 50%, rgba(254, 243, 199, 0.95) 100%)',
                backdropFilter: 'blur(20px)',
            }}
        >
            {/* Decorative Hearts Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-rose-300/30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            fontSize: `${Math.random() * 30 + 20}px`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 4,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    >
                        💕
                    </motion.div>
                ))}
            </div>

            {/* Main Content */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-center z-10 px-6 max-w-lg"
            >
                {/* Decorative Top */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                    className="text-6xl mb-8"
                >
                    💕
                </motion.div>

                {/* Main Text */}
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="font-serif text-4xl md:text-5xl font-semibold text-rose-700 mb-4"
                >
                    Before we begin
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="text-xl md:text-2xl text-rose-600/80 mb-12 font-light"
                >
                    Please wear your earphones for the best experience 🎧
                </motion.p>

                {/* Pulsing Button */}
                <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="relative group"
                >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse-heart" />

                    {/* Button */}
                    <div className="relative px-12 py-5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-white font-medium text-xl shadow-2xl transition-all duration-300 group-hover:shadow-rose-500/40">
                        <span className="flex items-center gap-3">
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                💖
                            </motion.span>
                            I'm Ready
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                            >
                                💖
                            </motion.span>
                        </span>
                    </div>
                </motion.button>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="mt-8 text-rose-400/60 text-sm font-handwritten text-lg"
                >
                    Something special awaits you...
                </motion.p>
            </motion.div>
        </motion.div>
    )
}

export default IntroScreen
