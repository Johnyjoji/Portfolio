
import AsciiField from "../Components/AsciiField";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative isolate min-h-svh w-full overflow-hidden bg-black">
      <AsciiField
        colors={["#4d5fff", "#8a96ff", "#e4e7ff"]}
        characters=" .:-+x*#%@"
        cell={11}
        wander
        className="z-[1]"
      />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-7 pb-16 select-none">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col items-center justify-center"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-center">
            Life in Technology
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-center text-white/40 text-sm md:text-base leading-relaxed font-quicklime tracking-wide"
        >
          A computer science student exploring the intersection of technology and creativity.
        </motion.p>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/30"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          <span className="text-[10px] tracking-[0.25em] uppercase font-quicklime">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
