import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import bittnetLogoRed from "@/assets/bittnet-logo-red.png";

const scrollToRomaniaLens = () => {
  const element = document.getElementById("ai-lens-romania");
  if (element) {
    const headerOffset = 100;
    const top =
      element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

const RomaniaLensPromoCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      <motion.button
        type="button"
        onClick={scrollToRomaniaLens}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.99 }}
        className="group w-full text-left rounded-xl bg-white border border-slate-200 p-5 sm:p-6 shadow-md hover:shadow-lg hover:border-red-300/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30 border-l-4 border-l-red-600"
      >
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={bittnetLogoRed}
              alt="Bittnet Training"
              className="h-8 w-auto shrink-0"
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-red-700 mb-1">
                AI Lens on Romania
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                LLPA × Bittnet
              </p>
              <p className="text-sm text-foreground leading-relaxed mb-1.5">
                <strong className="text-red-700">5.21%</strong>
                <span className="text-muted-foreground"> — dead last in the EU. Not a rounding error.</span>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Two-thirds of urban Romanians already use AI; their employers are miles behind.
                Frontier banks and tech vendors deploy at scale — the counted middle barely registers.
                This lens maps the gap, names the causes, and admits what the public record
                still can&apos;t tell you. Read <strong className="text-foreground font-medium">R1–R5</strong>.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-sm font-medium text-red-600 group-hover:text-red-700 shrink-0">
              Read lens
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </motion.button>
    </motion.div>
  );
};

export default RomaniaLensPromoCard;
