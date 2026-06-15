import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import bittnetLogoRed from "@/assets/bittnet-logo-red.png";
import bittnetQrCode from "@/assets/bittnet-qr-code.png";
import { typography } from "./styles";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "askformore@bittnet.ro",
    href: "mailto:askformore@bittnet.ro",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(+40) 731.700.226",
    href: "tel:+40731700226",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.bittnet.ro",
    href: "https://www.bittnet.ro",
  },
  {
    icon: MapPin,
    label: "Address",
    value:
      "Progresului Street, No. 1, One Cotroceni Park Office, Building B, 4th Floor, Bucharest, 052034",
    href: undefined,
  },
];

const BittnetContact = () => {
  return (
    <section
      id="bittnet-contact"
      className="mt-12 pt-10 border-t border-slate-200 scroll-mt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-8">
          <div className="flex-1 min-w-0">
            <img
              src={bittnetLogoRed}
              alt="Bittnet Training"
              className="h-9 sm:h-10 w-auto mb-5"
            />

            <span className="font-body text-xs font-semibold tracking-widest uppercase text-red-600 mb-2 block">
              Partner contact
            </span>
            <h3 className="font-display text-2xl font-semibold text-red-950 mb-2">
              Bittnet Training
            </h3>
            <p className={`${typography.bodySmall} mb-6 max-w-lg`}>
              LLPA&apos;s Romanian member and co-publisher of this lens. For
              questions about enterprise AI adoption in Romania or training
              programmes, get in touch.
            </p>

            <ul className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-red-600" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-red-600/80 mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="block hover:opacity-80 transition-opacity"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col items-center shrink-0 lg:pt-2">
            <a
              href="https://www.bittnet.ro"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <img
                src={bittnetQrCode}
                alt="QR code linking to www.bittnet.ro"
                className="w-36 h-36 sm:w-40 sm:h-40 rounded-lg border border-red-100 group-hover:border-red-300 transition-colors"
              />
            </a>
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Scan to visit
              <br />
              <span className="font-medium text-red-700">www.bittnet.ro</span>
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BittnetContact;
