import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Placeholder photos - Replace these URLs with your actual photos
const photos = [
    {
        id: 1,
        url: '/images/photos/photo1.jpg',
        caption: 'These eyes',
        rotation: 0,
    },
    {
        id: 2,
        url: '/images/photos/photo2.jpg',
        caption: 'Together Best',
        rotation: 0,
    },
    {
        id: 3,
        url: '/images/photos/photo3.jpg',
        caption: 'These Sweet Memories',
        rotation: 0,
    },
    {
        id: 4,
        url: '/images/photos/photo4.jpg',
        caption: 'My Favorite Person',
        rotation: 0,
    },
    {
        id: 5,
        url: '/images/photos/photo5.jpg',
        caption: 'Travel Together',
        rotation: 0,
    },
    {
        id: 6,
        url: '/images/photos/photo6.jpg',
        caption: 'You Mean Everything 💗',
        rotation: 0,
    },
    {
        id: 7,
        url: '/images/photos/photo7.jpg',
        caption: 'My Safe Place',
        rotation: 0,
    },
    {
        id: 8,
        url: '/images/photos/photo8.jpg',
        caption: 'Always Smiling With You',
        rotation: 0,
    },
    {
        id: 9,
        url: '/images/photos/photo9.jpg',
        caption: 'Mine Forever',
        rotation: 0,
    },
]

const PhotoGallery = ({ onComplete }) => {
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
    const [showAll, setShowAll] = useState(false)
    const [flash, setFlash] = useState(false)

    useEffect(() => {
        if (currentPhotoIndex < photos.length) {
            // Trigger flash shortly after photo index changes
            const flashTimer = setTimeout(() => {
                setFlash(true)
                setTimeout(() => setFlash(false), 200)
            }, 100)

            const timer = setTimeout(() => {
                if (currentPhotoIndex < photos.length - 1) {
                    setCurrentPhotoIndex(prev => prev + 1)
                } else {
                    setCurrentPhotoIndex(photos.length) // Trigger showAll
                }
            }, 4000) // 4 seconds per photo to see it "develop"

            return () => {
                clearTimeout(flashTimer)
                clearTimeout(timer)
            }
        } else {
            setShowAll(true)
            const completeTimer = setTimeout(onComplete, 7000)
            return () => clearTimeout(completeTimer)
        }
    }, [currentPhotoIndex, onComplete])

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 min-h-screen overflow-hidden flex items-center justify-center bg-zinc-950"
        >
            {/* Dark Studio Background with subtle light leaks */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 -left-1/4 w-1/2 h-full bg-rose-500/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-full bg-pink-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Camera Flash Effect */}
            <AnimatePresence>
                {flash && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.1 }}
                        className="fixed inset-0 z-[100] bg-white pointer-events-none"
                        style={{ mixBlendMode: 'overlay' }}
                    />
                )}
            </AnimatePresence>

            {/* Title */}
            <motion.h2
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute top-8 left-1/2 -translate-x-1/2 font-handwritten text-3xl md:text-5xl text-rose-100 z-30 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            >
                Snapshots of Our Love
            </motion.h2>

            {/* Gallery Content */}
            <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {showAll ? (
                        <motion.div
                            key="collage"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="relative w-full h-full flex items-center justify-center p-8 flex-wrap gap-4"
                        >
                            {photos.map((photo, index) => (
                                <motion.div
                                    key={`final-${photo.id}`}
                                    initial={{
                                        scale: 0,
                                        opacity: 0,
                                        rotate: 0,
                                    }}
                                    animate={{
                                        scale: 1,
                                        opacity: 1,
                                        rotate: 0,
                                        // Grid layout for 9 photos
                                        x: (index % 3 - 1) * 220,
                                        y: (Math.floor(index / 3) - 1) * 260,
                                    }}
                                    transition={{
                                        delay: index * 0.15,
                                        type: 'spring',
                                        stiffness: 120,
                                        damping: 18
                                    }}
                                    className="absolute polaroid hover:z-50 cursor-pointer"
                                    style={{ zIndex: index }}
                                >
                                    <img
                                        src={photo.url}
                                        alt=""
                                        className="w-24 h-32 md:w-32 md:h-40 object-cover"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        currentPhotoIndex < photos.length && (
                            <motion.div
                                key={photos[currentPhotoIndex].id}
                                initial={{
                                    x: 800, // Come from Right
                                    opacity: 0,
                                    rotate: 0,
                                    scale: 0.8
                                }}
                                animate={{
                                    x: 0, // Stay in Centre
                                    opacity: 1,
                                    rotate: 0,
                                    scale: 1
                                }}
                                exit={{
                                    x: -800, // Move to Left
                                    opacity: 0,
                                    rotate: 0,
                                    scale: 0.8,
                                    transition: { duration: 0.8, ease: "easeInOut" }
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 70,
                                    damping: 15,
                                    mass: 1.2
                                }}
                                className="polaroid z-20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] absolute"
                            >
                                {/* The "Developing Film" Effect Container */}
                                <div className="relative overflow-hidden">
                                    {/* Grainy Overlay */}
                                    <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
                                        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />

                                    {/* Light Leak Overlay */}
                                    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                                        <motion.div
                                            animate={{ x: [100, -100], opacity: [0, 0.4, 0] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-500/20 to-transparent skew-x-12" />
                                    </div>

                                    <motion.img
                                        src={photos[currentPhotoIndex].url}
                                        alt=""
                                        className="w-64 h-80 md:w-80 md:h-96 object-cover"
                                        initial={{ filter: 'grayscale(1) contrast(1.5) blur(10px)', opacity: 0.5 }}
                                        animate={{ filter: 'grayscale(0) contrast(1) blur(0px)', opacity: 1 }}
                                        transition={{ duration: 3, delay: 0.2 }}
                                    />
                                </div>

                                <motion.p
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.5 }}
                                    className="mt-4 text-center font-handwritten text-xl md:text-2xl text-gray-700 leading-tight"
                                >
                                    {photos[currentPhotoIndex].caption}
                                </motion.p>
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
            </div>

            {/* Film Strip Progress */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-4 px-10">
                <div className="h-[2px] w-1/4 bg-white/10 hidden md:block" />
                <div className="flex gap-3">
                    {photos.map((_, index) => (
                        <motion.div
                            key={index}
                            className={`w-3 h-3 border border-white/20 transition-all duration-500 rotate-45 ${index === currentPhotoIndex
                                ? 'bg-rose-500 scale-125 shadow-[0_0_15px_rgba(244,63,94,0.8)]'
                                : index < currentPhotoIndex ? 'bg-rose-900/50' : 'bg-transparent'}`}
                        />
                    ))}
                </div>
                <div className="h-[2px] w-1/4 bg-white/10 hidden md:block" />
            </div>
        </motion.div>
    )
}

export default PhotoGallery
