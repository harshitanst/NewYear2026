import { motion } from 'framer-motion'

const LetterPage = ({ onRestart }) => {
    // Replace this with your actual letter content
    const letterContent = `My Dearest Love,

As we step into 2026 together, I wanted to take a moment to tell you just how much you mean to me.

Cutu, Maybe these are the words I kept saying to you everyday and by this time you may be bored of it but I still say it with all my heart of how much you are just important to me and dearest to me .

I know this letter can go long so hold your seat tight with a cup of tea and a kurkure packet so that u are not sleepy in between reading it .

Sach kahun toh mujhe vishwas nahi hota ki this is my 3rd new year i am celebrating new year with you and it's already been 3 years of me irritating you with my faaltu ke gossips and 100 times of "love you" wale text messages per day. kayi baar mujhe pta hai tu hojata hai bohot jyada irritate mujhse prr kya karun mujhe obsession itna hai tujhse ki mun karta hai bss tere paas hi baithi rahun hur time, sub kuch chor ke . Kayi baar main bhi ho jaati hu gussa dusron ko dekh ke shayad or sach mein itni pagal hu ki baaki hur precious stone ke saath kohinoor ko compare karne lagti hu. Mujhe nhi pta sach mein aise kyun hu main, tujhe pahale bin baat ke bohot kuch bol deti hu, tujhe ekdum hurt kar deti hu, or frr tujhse hi ye expect karti hu ki tu manaye or jub tu nahi manata toh or gussa karti hu, cutu is cheej ko is saal sudhanrne ki koshish karungi pakka. pata nahi tu jaanta hai ki nahi prr tujhe kuch bhi bolke ya tujhe hurt karke i think the most hurt person is me in the end. Mere liye tu bohot jyada important hai cutu and like sach mein itna pyaar hai na ki i just can't - can't hurt you. 

cutu jo reels aati hain mere paas ye kahakar ki either he will be my husband or will be my biggest heartbreak, that he in my story is you. main nahi roti hu aise , i am really strong sach mein - prr pata nahi kyun tere saamne itni naazuk hojati hu, itni bachi ban jaati hu, main nahi karti cutu tere saamne acting rone ki prr tere gusse se in aankhon se jharna beh jaata hai or tu jaise hi hunsta hai mujhe hunsi aajati hai. Mujhe aisa lagta hai jaise main koi gudiyan hu jiska controller tere paas hai. Cutu ye shayad main khud mein kabhi change bhi na kar paayun prr is saal tujhe bilkul hurt na karne ki kaushish karungi or kum royungi.

cutu jitni care shayad tu karta hai utni care meri koyi nhi kar skta , tu jub mere paas hota hai your actions and eyes tell me everything which you don't express by words. tujhse hur baar jhagadati hu letters ke liye prr shayad teri aankhein hi kaafi hai padhke sub samajhne ke liye . jaise jaise saal beet rahe hain mera pyaar teri taraf bss badhta or badhta hi jaa raha hai. main sach mein kuch bhi nahi hu cutu tere bina. tu jis tarah se meri hur khushi mein shaamil rehta hai , hur tareeke se mujhe support karta hai , gusse mein bhi even shaant rehta hai or kabhi bhi mujhe akela nahi chorta. I totally believe cutu ki chahe mere paas koi ho ya na ho , i am sure tu humesha rahega! rahega na cutu?

main janti hu tu ub-bhi kuch nahi bolega prr koina tera chehra dekh kar samajh jaayungi, is saal koi hurtful-jokes nahi honge cutu , kisi ek tareeke se bhi tujhe bura feel nahi hone dungi. cutu all i want is you to be the happiest person in the world. bhagwaan kare mere hisse ki khushiyaan bhi sub tujhe de de or bss mere hisse mein mujhe tujhe de de. meri jaaaaan, is saal tu bilkul beemar na ho , appan dono bohot saari jagah ghumein or tu bohot aache oe sache dost bhi banaye or saath mein tera acedemic target bhi achieve hota rahe or tu bohot bohot successful bane.  

You are my today, my tomorrow, and my forever cutu.

I love you more than words could ever express.

Happy New Year, my love, my cutu! 

Forever Yours,
Your One and Only sweetu`

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 min-h-screen overflow-hidden flex items-center justify-center p-4 md:p-8"
            style={{
                background: 'linear-gradient(135deg, #fef3c7 0%, #fdf4f5 30%, #ffe4e6 60%, #fecdd3 100%)',
            }}
        >
            {/* Floating Hearts Background (Fixed) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-rose-300/30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            fontSize: `${Math.random() * 30 + 20}px`,
                        }}
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            rotate: [0, 15, -15, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: Math.random() * 4 + 6,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    >
                        💕
                    </motion.div>
                ))}
            </div>

            {/* Scrollable Wrapper */}
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto scroll-smooth custom-scrollbar pr-2">
                {/* Letter Container */}
                <motion.div
                    initial={{ y: 100, scale: 0.9, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{
                        delay: 0.3,
                        duration: 1.2,
                        type: 'spring',
                        damping: 20
                    }}
                    className="relative w-full pt-10 pb-20"
                >
                    {/* Letter Paper */}
                    <div className="paper-texture rounded-2xl p-8 md:p-14 shadow-[0_30px_100px_-20px_rgba(225,29,72,0.3)] relative overflow-hidden backdrop-blur-[2px]">
                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                            <div
                                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-400 to-pink-500 rotate-45 translate-x-16 -translate-y-16 shadow-lg"
                            />
                            <span className="absolute top-4 right-4 text-white text-2xl drop-shadow-md">💌</span>
                        </div>

                        {/* Decorative Header Line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="h-[2px] bg-gradient-to-r from-transparent via-rose-400/50 to-transparent mb-10"
                        />

                        {/* Letter Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 1 }}
                            className="font-handwritten text-5xl md:text-6xl text-rose-600 text-center mb-10 drop-shadow-sm"
                        >
                            My Love Letter
                        </motion.h1>

                        {/* Date */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="text-right font-serif text-rose-500/60 italic mb-8 border-r-2 border-rose-200 pr-4"
                        >
                            New Year's Eve, 2026
                        </motion.p>

                        {/* Letter Content */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2, duration: 1 }}
                            className="font-handwritten text-2xl md:text-3xl text-slate-700 leading-relaxed whitespace-pre-line"
                        >
                            {letterContent.split('\n\n').map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.5 + index * 0.3, duration: 0.8 }}
                                    className="mb-8 hover:text-rose-600 transition-colors duration-300"
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </motion.div>

                        {/* Decorative Footer Line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 2.5, duration: 1 }}
                            className="h-[2px] bg-gradient-to-r from-transparent via-rose-400/50 to-transparent mt-12 mb-8"
                        />

                        {/* Hearts at bottom */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 3 }}
                            className="flex justify-center gap-4"
                        >
                            {['💕', '💖', '💗', '💖', '💕'].map((heart, i) => (
                                <motion.span
                                    key={i}
                                    animate={{
                                        y: [0, -8, 0],
                                        scale: [1, 1.2, 1],
                                        filter: ['blur(0px)', 'blur(1px)', 'blur(0px)']
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        delay: i * 0.2,
                                        repeat: Infinity,
                                    }}
                                    className="text-3xl"
                                >
                                    {heart}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ scale: 0, rotate: -270 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                            delay: 2,
                            type: 'spring',
                            stiffness: 150,
                            damping: 10
                        }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                    >
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-red-700 flex items-center justify-center border-2 border-rose-300/30">
                            <span className="text-white text-3xl">❤️</span>
                        </div>
                    </motion.div>

                    {/* End Message & Restart */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-center mt-20 p-8"
                    >

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.8)' }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => document.querySelector('.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="px-10 py-4 bg-white/60 backdrop-blur-sm rounded-full text-rose-600 font-bold shadow-lg hover:shadow-rose-200 transition-all border border-rose-100 flex items-center gap-2"
                            >
                                <span className="text-xl">↑</span> Back to top
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px -10px rgba(244,63,94,0.3)' }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onRestart}
                                className="px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-white font-bold transition-all flex items-center gap-2"
                            >
                                <span className="text-xl">✨</span> Replay
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default LetterPage
