import { motion } from 'framer-motion'

const BackgroundCircles = () => (
  <motion.div
    aria-hidden="true"
    initial={{ opacity: 0 }}
    animate={{ scale: [1, 2, 2, 3, 1], opacity: [0.1, 0.2, 0.4, 0.8, 0.1, 1.0] }}
    transition={{ duration: 2.5 }}
    className="pointer-events-none absolute inset-0 flex items-center justify-center"
  >
    <div className="absolute h-[200px] w-[200px] animate-ping rounded-full border border-zinc-600 motion-reduce:animate-none" />
    <div className="absolute h-[300px] w-[300px] animate-ping rounded-full border border-zinc-600 motion-reduce:animate-none" />
    <div className="absolute h-[500px] w-[500px] animate-ping rounded-full border border-zinc-600 motion-reduce:animate-none" />
    <div className="absolute h-[650px] w-[650px] animate-pulse rounded-full border border-[#F7AB0A] opacity-20 motion-reduce:animate-none" />
  </motion.div>
)

export default BackgroundCircles
