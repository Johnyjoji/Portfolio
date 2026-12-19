import Craftsman from "../Components/Craftsman";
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
      <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-7 pb-10 select-none">
        <div className="w-full max-w-[960px] text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="m-0 text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight"
          >
            <Craftsman text="Life in Technology" className="aspect-4/1 w-full mx-auto" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 max-w-2xl mx-auto text-white/40 text-sm md:text-base leading-relaxed font-quicklime tracking-wide"
          >
            A computer science student exploring the intersection of technology and creativity.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1.5 text-white/30"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <span className="text-[10px] tracking-widest uppercase font-quicklime">Scroll</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}