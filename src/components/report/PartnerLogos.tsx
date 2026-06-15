import llpaLogoWhite from "@/assets/llpa-logo-white.svg";
import llpaLogoDark from "@/assets/llpa-logo-dark.svg";
import bittnetLogoRed from "@/assets/bittnet-logo-red.png";
import bittnetLogoWhite from "@/assets/bittnet-logo-white.png";
import { cn } from "@/lib/utils";

interface PartnerLogosProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  layout?: "horizontal" | "vertical";
  className?: string;
}

const PartnerLogos = ({
  variant = "dark",
  size = "md",
  layout = "vertical",
  className,
}: PartnerLogosProps) => {
  const isDark = variant === "dark";
  const isHorizontal = layout === "horizontal";

  const llpaClass =
    size === "xl" ? "h-10" : size === "lg" ? "h-7" : size === "md" ? "h-5" : "h-4";
  const bittnetClass = cn(
    "w-auto shrink-0",
    isHorizontal && size === "xl"
      ? "h-11"
      : isHorizontal && size === "lg"
        ? "h-9"
        : size === "lg"
          ? "h-6"
          : size === "md"
            ? "h-5"
            : "h-4",
  );
  const xClass =
    size === "xl" ? "text-base" : size === "lg" ? "text-sm" : size === "md" ? "text-xs" : "text-[10px]";

  return (
    <div
      className={cn(
        "flex items-center",
        isHorizontal ? "flex-row gap-2.5" : "flex-col gap-0.5",
        size === "xl" && isHorizontal && "gap-4",
        className,
      )}
    >
      <img
        src={isDark ? llpaLogoWhite : llpaLogoDark}
        alt="LLPA"
        className={cn(llpaClass, "w-auto shrink-0")}
      />
      <span
        className={cn(
          xClass,
          "font-medium leading-none shrink-0",
          isDark ? "text-slate-400" : "text-muted-foreground",
        )}
      >
        ×
      </span>
      <img
        src={isDark ? bittnetLogoWhite : bittnetLogoRed}
        alt="Bittnet Training"
        className={bittnetClass}
      />
    </div>
  );
};

export default PartnerLogos;
