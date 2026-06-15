import { motion } from "framer-motion";
import PartnerLogos from "./PartnerLogos";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-slate-900 -mb-px py-20 md:py-28">
      <div className="container relative z-10 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <PartnerLogos
            variant="dark"
            size="xl"
            layout="horizontal"
            className="justify-center gap-4 mb-10"
          />

          {/* Report Type */}
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase mb-8">
            Research Report
          </p>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
            Enterprise AI Adoption Report 2025
          </h1>
          
          <p className="text-xl text-slate-300 mb-14">
            Global Patterns, Barriers, and Outlook
          </p>

          <div className="mb-16 flex justify-center">
            <a
              href="#ai-lens-romania"
              className="group block w-full max-w-lg rounded-xl border border-slate-700/80 bg-slate-800/40 px-8 py-6 text-center transition-colors hover:border-slate-600 hover:bg-slate-800/60 border-t-[3px] border-t-red-500/50"
            >
              <p className="text-slate-500 text-xs font-medium tracking-widest uppercase mb-2">
                Co-published market deep-dive
              </p>
              <p className="font-display text-xl md:text-2xl font-semibold text-white group-hover:text-slate-100 transition-colors">
                AI Lens on Romania
              </p>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                Enterprise AI Adoption, 2025–2026
              </p>
            </a>
          </div>

          {/* Report metadata */}
          <div className="inline-flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-400 border-t border-slate-700 pt-10 pb-4">
            <div>
              <span className="text-slate-500">Published:</span>{" "}
              <span className="text-slate-300">March 2026</span>
            </div>
            <div>
              <span className="text-slate-500">Coverage:</span>{" "}
              <span className="text-slate-300">Global Enterprise</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
