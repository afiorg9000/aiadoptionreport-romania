import { motion } from "framer-motion";
import {
  Building2,
  Globe2,
  Landmark,
  Lightbulb,
  MapPin,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import DataTableStandard from "./DataTableStandard";
import RomaniaLensCitation from "./RomaniaLensCitation";
import RomaniaLensReferences from "./RomaniaLensReferences";
import BittnetContact from "./BittnetContact";
import bittnetLogoWhite from "@/assets/bittnet-logo-white.png";
import { typography, spacing, containers } from "./styles";

const Prose = ({ text }: { text: string }) => (
  <p className={`${typography.body} ${spacing.paragraphMargin}`}>
    <RomaniaLensCitation text={text} />
  </p>
);

const revealUrbanUsers = [
  { metric: "Used AI tools at least occasionally", y2025: "47%", y2026: "68%" },
  { metric: "Use AI for work-related tasks", y2025: "31%", y2026: "44%" },
  { metric: "Use AI for personal planning", y2025: "19%", y2026: "30%" },
  { metric: "High/very high trust in AI output", y2025: "65%", y2026: "55%" },
];

const digitalLiteracySkills = [
  { indicator: "At least basic digital skills", romania: "31.8%", euAverage: "~56%" },
  { indicator: "Above-basic digital skills", romania: "~9%", euAverage: "27.3%" },
  { indicator: "ICT specialists (share of employment)", romania: "2.7%", euAverage: "5.0%" },
  { indicator: "Female share of ICT specialists", romania: "27.6–27.8%", euAverage: "19.5%" },
];

const euAdoptionComparison = [
  { rank: "1", market: "Denmark", rate: "42.03%" },
  { rank: "2", market: "Finland", rate: "37.82%" },
  { rank: "3", market: "Sweden", rate: "35.04%" },
  { rank: "—", market: "EU-27 average", rate: "19.95%" },
  { rank: "25", market: "Bulgaria", rate: "8.55%" },
  { rank: "26", market: "Poland", rate: "8.36%" },
  { rank: "27", market: "Romania", rate: "5.21%" },
];

const sectorDeployments = [
  {
    sector: "Banking",
    icon: Landmark,
    borderClass: "border-l-llpa-blue",
    iconClass: "text-llpa-blue",
    points: [
      "Over 1.3 million people used Banca Transilvania's AI channels in 2025; Chat BT served 700,000+ users and resolved most queries without a human handoff [18].",
      "BCR runs ~80,000 chatbot conversations a month; Raiffeisen has had an in-house AI team since 2019 [17].",
    ],
  },
  {
    sector: "Retail and e-commerce",
    icon: ShoppingCart,
    borderClass: "border-l-llpa-green",
    iconClass: "text-llpa-green",
    points: [
      "eMAG earmarked ~€40m for AI; sellers listed 31 million products using AI tools in 2025, up 50% year-on-year [19].",
      "Kaufland and Auchan run AI in store operations and waste reduction.",
    ],
  },
  {
    sector: "IT and technology vendors",
    icon: Building2,
    borderClass: "border-l-llpa-yellow",
    iconClass: "text-llpa-yellow",
    points: [
      "UiPath reported $1.85bn ARR for fiscal Q4 2026; ~1,100 of ~4,000 staff are in Romania [20].",
      "Stefanini reports ~90% of Romanian developers use AI daily; over half of Endava's 11,479 staff used AI in projects; Bitdefender has embedded AI since 2008; DRUID closed a $31m Series C [21].",
    ],
  },
  {
    sector: "Public sector",
    icon: Globe2,
    borderClass: "border-l-llpa-orange",
    iconClass: "text-llpa-orange",
    points: [
      "ANAF's systems validate and digitally sign every e-Factura invoice under the B2C mandate [22].",
      "The digitalisation authority signed a four-year deal with Endava to migrate 30+ government applications to a private cloud [21].",
    ],
  },
  {
    sector: "Manufacturing",
    icon: TrendingUp,
    borderClass: "border-l-llpa-blue",
    iconClass: "text-llpa-blue",
    points: [
      "Bosch Romania describes the country's largest AI specialist team at its Cluj centre.",
      "Dacia and major automotive suppliers have not published deployment rates — plant-level data is sparse.",
    ],
  },
];

const structuralFactors = [
  {
    title: "An IT sector built for export, not for home",
    body: "Romania's IT&C industry is among the largest in CEE — **€23.6bn turnover in 2024, 6.67% of GDP** [13] — but it is overwhelmingly an outsourcing industry: roughly three-quarters of activity is services for foreign clients, and 97% of firms are SMEs. Most Romanian engineers building AI are building it for customers abroad, and the firms that outgrew outsourcing — UiPath, Bitdefender, DRUID — sell predominantly to international markets. The capability exists inside Romania; the demand that would absorb it sits mostly outside it.",
  },
  {
    title: "The EU's lowest digital literacy",
    body: "On every standard skills measure, Romania sits at or near the bottom of the EU [14] — and a skills shortage is the single most-cited reason EU firms give for considering but not adopting AI [1].",
    table: {
      columns: [
        { key: "indicator", header: "Indicator" },
        { key: "romania", header: "Romania" },
        { key: "euAverage", header: "EU average" },
      ],
      data: digitalLiteracySkills,
    },
  },
  {
    title: "An economy of very small firms — read carefully",
    body: "Romania's firms skew small: 99.7% are SMEs and ~95% micro-enterprises, at about half the EU's business density per head. Small firms adopt least [24] — but micro-firms are outside the Eurostat measure, so they don't directly move the 5.21% adoption rate. The weight falls on the counted small and medium firms, and only **26.8% of Romanian SMEs** even meet the EU's basic digital-intensity threshold [14].",
  },
  {
    title: "EU digital funding is running late",
    body: "Romania's recovery plan (PNRR), now ~€21.4bn after renegotiation, is the obvious lever for SME digitalisation [16] — but its digital component has been among the slowest to spend, executing only ~21.5% by early 2026. Romania permanently lost €458.7m from one payment request in May 2026, and SME grant windows (€20K–€100K) must be implemented by 30 June and paid by 31 August.",
  },
  {
    title: "A strategy with no money behind it",
    body: "Romania adopted a National AI Strategy 2024–2027 only in mid-2024 [15] — among the last in the EU — and without a central budget: each institution funds its own measures, a structure the OECD flags as a delivery constraint [12]. Underlying R&D spend is the EU's lowest at ~0.46% of GDP.",
  },
  {
    title: "Unsanctioned use no one is counting",
    body: "Global benchmarks find that most employees who use AI hide it from their employer, and that most workplaces have no AI policy at all [9][11] — so Romania's 5.21% formal adoption rate almost certainly understates what is actually happening inside organisations, by an unknown margin.",
  },
];

const RomaniaLens = () => {
  return (
    <div
      id="ai-lens-romania"
      className="print:break-before-page relative border-t-4 border-red-600 scroll-mt-28"
    >
      {/* Chapter cover */}
      <section className="relative bg-slate-900 border-b border-red-900/30">
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/40 via-transparent to-transparent" />
        <div className="container relative z-10 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <img
              src={bittnetLogoWhite}
              alt="Bittnet Training"
              className="h-8 sm:h-10 w-auto mb-8"
            />
            <p className="text-red-400/90 text-sm font-medium tracking-widest uppercase mb-4">
              Market deep-dive · LLPA × Bittnet
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
              AI Lens on Romania
            </h2>
            <p className="text-xl sm:text-2xl text-slate-300 mb-2 font-display">
              Enterprise AI Adoption, 2025–2026
            </p>
            <p className="text-base text-slate-400 mb-8">
              A market deep-dive applying the global report&apos;s lens to a single country
            </p>
            <div className="inline-flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-400 border-t border-slate-700 pt-6">
              <div>
                <span className="text-slate-500">Published:</span>{" "}
                <span className="text-slate-300">June 2026</span>
              </div>
              <div>
                <span className="text-slate-500">Coverage:</span>{" "}
                <span className="text-slate-300">Romanian Enterprise AI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="ro-about" className={`${spacing.section} bg-white scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-red-950 mb-6">
            About this lens
          </h3>
          <Prose text="The global report above maps enterprise AI adoption worldwide [25]. **This lens applies that same framework to Romania** — where adoption stands in 2025–2026, how the country compares with the rest of the EU, and the structural factors behind the gap. Like the rest of this report, it draws only on public data: Eurostat, national surveys, and regulator and company disclosures, with each figure read against its own scope. The Romania findings are organised as **R1–R5** below; sources for this lens sit at the end." />
        </div>
      </section>

      {/* R1 */}
      <section id="ro-section-1" className={`${spacing.section} bg-slate-50/50 scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={5}
            label="R1"
            title="What we found"
            lens
            id="ro-section-1-header"
          />

          <Prose text="**Enterprise adoption is the EU's lowest, and rising slowly.** Romania's rate has roughly doubled on paper each year — 1.5% in 2023, 3.1% in 2024, 5.21% in 2025 [1][2] — but the absolute steps are small and the relative growth is slowing, not accelerating. The most common enterprise use is organising administration and management processes, unlike the EU norm where marketing and sales lead." />

          <Prose text="**The internal spread is the widest in the EU.** On 2023 regional data, enterprise AI use ran from 3.6% in Bucharest-Ilfov to 0.2% in Sud-Vest Oltenia — a roughly 18-fold gap [2]. There is no single 'Romania' here; there is a capital-region economy and a very different rest-of-country one." />

          <Prose text="**Individuals are far ahead of their employers.** Among urban internet users, AI use jumped from 47% to 68% in a year, and work use rose with it [4]. Trust, notably, cooled over the same period — which reads as a more discriminating user base, not a more credulous one." />

          <div className="mb-8">
            <DataTableStandard
              columns={[
                {
                  key: "metric",
                  header: (
                    <RomaniaLensCitation text="Urban internet users (Reveal) [4]" />
                  ),
                },
                { key: "y2025", header: "2025" },
                { key: "y2026", header: "2026" },
              ]}
              data={revealUrbanUsers}
            />
          </div>

          <Prose text="A second set of readings is **nationally representative** rather than urban, and most of it counts **generative AI specifically** rather than any AI tool. Eurostat's 2025 release puts individual GenAI use among all Romanian adults at **17.8%** — **the EU's lowest**, against a **32.7%** average [3] — rising to **44.1%** among the **16–24 cohort** (EU average **64%**), while Microsoft's Q1 2026 telemetry puts working-age GenAI use at **17.5%** [10]. Individual uptake sits in the **high teens** overall, markedly higher among the young, and **low by EU standards**." />

          <div className="rounded-xl border-2 border-red-200 bg-red-50 p-6 mb-8">
            <p className={`${typography.blockTitle} mb-3 flex items-center gap-2 text-red-900`}>
              <Lightbulb className="w-4 h-4 text-red-600" />
              Intent is high; realised value is not
            </p>
            <Prose text="In the PwC Romania CEO Survey, **48%** of executives report a clear AI strategy and **67%** call their organisation AI-open — yet only **12%** report AI generating both **new revenue and cost savings**, and **more than half** say AI use in core processes is still **minimal** [6]. This matches Europe at large: **86%** of leaders plan to increase AI investment in 2026 [8], but only **18%** say they can **fully leverage** what they already have. **The estimated upside is large but unrealised.**" />
          </div>

          <p className={`${typography.blockTitle} mb-4`}>
            Where AI is in production, it is at scale — and concentrated in large firms
          </p>
          <p className={`${typography.bodySmall} mb-6`}>
            Deployment clusters in banking, retail and e-commerce, IT services, and parts of
            the public sector.
          </p>

          <div className="space-y-4 mb-6">
            {sectorDeployments.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.sector}
                  className={`${containers.card} border-l-4 ${item.borderClass}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className={`w-4 h-4 ${item.iconClass}`} />
                    <h4 className={typography.smallTitle}>{item.sector}</h4>
                  </div>
                  <ul className="space-y-2">
                    {item.points.map((point, i) => (
                      <li key={i} className={typography.bodySmall}>
                        <RomaniaLensCitation text={point} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <Prose text="**Scan the list and one pattern holds**: every deployment we could document belongs to a **large enterprise** or a **frontier technology vendor** — not a mid-sized firm in a typical Romanian sector. **R2** works out what that concentration means for the adoption rate the data reports." />
        </div>
      </section>

      {/* R2 */}
      <section id="ro-section-2" className={`${spacing.section} bg-white scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={6}
            label="R2"
            title="What it means"
            lens
            id="ro-section-2-header"
          />

          <Prose text="This section works out where in the economy the low 5.21% adoption rate most plausibly originates. The reading is an inference, not a measurement, and its limits are noted as they arise." />
          <Prose text="**The scope of the measure matters before anything else.** Eurostat counts only firms of 10+ employees. Romania's ~772,000 micro-enterprises — about 95% of all firms — are therefore outside the measure entirely. So the sheer prevalence of tiny firms cannot, by itself, pull down the 5.21% adoption rate; those firms are not in the denominator. What can pull it down is the composition of the counted population. Across the EU, large firms adopt at 55%, medium at 30%, and small at 17% [24]. If Romania's 10+ universe skews toward the smaller, lower-adopting end, the aggregate falls." />
          <Prose text="**Capability is unlikely to be the binding constraint at country level.** UiPath, Bitdefender, DRUID, Endava, Stefanini and FintechOS operate at the global frontier [13][20][21]; the skills to build and run AI plainly exist in Romania at scale. This does not rule out a skills shortage inside individual smaller firms — R3 shows Romania has the EU's weakest digital-literacy base — but it does rule out the idea that the country as a whole lacks the capability." />
          <Prose text="**Awareness is unlikely to be it either.** Two-thirds of urban Romanians use AI [4], half of CEOs report a strategy, and two-thirds call their organisation AI-open [6]." />
          <Prose text="What remains points to the counted small-and-medium layer. Large firms deploy at EU-comparable rates (the documented cases in R1). Micro-firms sit outside the measure and do not deploy in any organised way. The firms that are both inside the measure and adopt least are the small and medium ones — roughly 10–249 employees — large enough to benefit from AI but, in many cases, too small to have built the capability in-house." />

          <div className="mt-8 p-6 rounded-xl border-2 border-red-300 bg-white border-l-4 border-l-red-600 shadow-sm">
            <p className={typography.body}>
              <RomaniaLensCitation text="The most plausible interpretation is that **Romania's enterprise AI gap stems from a deployment shortfall within its counted small-and-medium firms (10–249 employees)**, rather than from any country-level deficit in capability or awareness." />
            </p>
          </div>
        </div>
      </section>

      {/* R3 */}
      <section id="ro-section-3" className={`${spacing.section} bg-slate-50/50 scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={5}
            label="R3"
            title="Why the gap exists"
            subtitle="Six structural features explain why formal enterprise adoption stays low while individuals and frontier firms race ahead."
            lens
            id="ro-section-3-header"
          />

          <div className="space-y-6">
            {structuralFactors.map((factor, index) => (
              <div key={factor.title} className={`${containers.card} scroll-mt-28 border-red-200/80`}>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white font-semibold text-sm flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className={`${typography.smallTitle} mb-2`}>{factor.title}</h4>
                    <p className={typography.body}>
                      <RomaniaLensCitation text={factor.body} />
                    </p>
                    {factor.table && (
                      <div className="mt-4">
                        <DataTableStandard
                          columns={factor.table.columns}
                          data={factor.table.data}
                          headerRowClassName="bg-sky-100"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* R4 */}
      <section id="ro-section-4" className={`${spacing.section} bg-white scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={6}
            label="R4"
            title="How Romania compares"
            lens
            id="ro-section-4-header"
          />

          <Prose text="Romania's position is best read against two backdrops: where the EU sits, and the fact that high adoption rarely converts to value anywhere [23]." />
          <Prose text="On Eurostat's 2025 release, Romania is **last in the EU-27** at **5.21%** adoption, against a **19.95%** average and Denmark's **42.03%** at the top [1]. **Almost every member state rose in 2025** — Denmark and Finland by **more than 13 points each** — while Romania's **+2.1-point gain** was **among the smallest**, so the **absolute gap to the leaders widened** even as Romania grew." />

          <div className="mb-8">
            <DataTableStandard
              columns={[
                { key: "rank", header: "", width: "w-14" },
                { key: "market", header: "Market" },
                { key: "rate", header: "Adoption (2025)" },
              ]}
              data={euAdoptionComparison}
              headerRowClassName="bg-sky-100"
              cellClassName={(row, rowIdx, _colKey, colIdx) => {
                if (colIdx !== 0) return undefined;
                if (rowIdx === -1) return "bg-sky-100";
                return row.market === "Romania" ? "bg-red-100" : "bg-sky-100";
              }}
              rowClassName={(row) =>
                row.market === "Romania" ? "bg-red-100 font-semibold" : ""
              }
            />
          </div>

          <Prose text="The second backdrop tempers the first. Being behind on adoption is not the same as being behind on value, because few are realising value anywhere. Around 88% of organisations globally use AI in at least one function, but fewer than 10% have scaled it within any single function; roughly 95% of generative-AI pilots never leave the experimental phase; and 56% of global CEOs say AI has produced nothing measurable so far [9][11]. The LLPA Enterprise AI Adoption Report 2025 frames the same divide more sharply still: **88% adoption against just 6% of organisations capturing significant value** [25]. This is genuine context, not exoneration: Romania is behind on the first step (deployment) while the rest of the EU is mostly stuck on the second (value). The two problems are different, and Romania has both." />

          <div className={`${containers.note} mt-8`}>
            <Prose text={'A reminder on reading the table above: these cross-source figures measure different things and are not averaged in this report. Eurostat (19.95%) counts EU firms of 10+ using one of six AI technologies in production; the US Census BTOS (~18%) counts any AI use at any firm size; OECD firm-level work puts cross-country use at 20.2%; the McKinsey/Stanford HAI "88%" counts organisations using AI in at least one function; Microsoft\'s individual telemetry (~16.3%) does not count organisations at all. Each belongs in its own frame.'} />
          </div>
        </div>
      </section>

      {/* R5 */}
      <section id="ro-section-5" className={`${spacing.section} bg-slate-50/50 scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={5}
            label="R5"
            title="What we couldn't determine"
            lens
            id="ro-section-5-header"
          />

          <Prose text="The two findings above leave one question more pressing than any other, and the value of this report rests on naming it plainly: the measured 5.21% adoption rate stands, but the interpretation behind it can only be sharpened by evidence the public record doesn't yet hold." />

          <Prose text="The clearest evidence about what works inside Romanian SMEs sits with the firms doing the work and the partners deploying alongside them, and it isn't in the public record yet. A deliberate search — vendor customer stories, the Romanian business press, PNRR grant lists, ANIS spotlights, EDIH publications, and academic case studies — surfaced no 50–249-employee firm with a public deployment naming the technology, the problem, and a measurable outcome together. That silence is an absence of reporting, not of activity: mid-market firms rarely publish case studies in any market, and the indirect signals — consultancies citing mid-market demand, programmes built to meet it, forecasts expecting it to grow — all point to work already underway." />

          <Prose text="Structured interviews or anonymised deployment data from a sample of 50–249-employee firms — capturing the technology, the business problem, the measurable outcome, and the failure modes that derailed the others — would convert the indirect signals throughout this report into described, sourced cases that can be weighed like any other evidence here. This is where the next real gain lies: not in more aggregate statistics, but in a handful of well-documented deployments that show the counted middle of the economy exactly what adoption looks like in practice — and what to do for their own business." />
        </div>
      </section>

      {/* Method and sources */}
      <section id="ro-methodology" className={`${spacing.section} bg-white border-t border-slate-200 scroll-mt-28`}>
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader
            sectionNumber={6}
            label="AI Lens"
            title="Method and sources"
            subtitle="How this Romania lens was built and where to find every citation."
            lens
            id="ro-methodology-header"
          />

          <Prose text="This lens synthesises Romanian and EU enterprise AI adoption data from public sources only; every claim is sourced at the point it is made. Where several measurement frameworks exist for one indicator, each is cited with its scope rather than averaged, and figures measuring different populations (firm-level adoption versus individual-usage surveys) are never compared directly. No confidential client or partner data is used. Where 2025 Eurostat figures are the most recent available they are used and labelled as such; regional figures use the 2023 reference year. The central interpretation (R2) and the documentation finding (R5) are inferences against public data, and R5 states the further research that would test each." />

          <div className={`${containers.cardSubtle} mt-8`}>
            <p className={`${typography.blockTitle} mb-3 flex items-center gap-2`}>
              <MapPin className="w-4 h-4 text-llpa-blue" />
              About LLPA
            </p>
            <p className={typography.body}>
              <RomaniaLensCitation text="The Leading Learning Partners Association (LLPA) is an international consortium of leading IT-training and skills-enablement companies, each the principal training partner in its own country, spanning 55+ countries; **Bittnet** is its Romanian member, and that partnership is the basis of this report. Its annual LLPA Enterprise AI Adoption Report 2025 — referenced throughout as the global baseline — provides the cross-market lens this study applies to Romania [25]." />
            </p>
          </div>

          <RomaniaLensReferences />

          <BittnetContact />

          <p className={`${typography.caption} mt-10 text-center`}>
            Published June 2026. Coverage: Romanian enterprise AI adoption, 2025–2026. © 2026
            LLPA × Bittnet
          </p>
        </div>
      </section>
    </div>
  );
};

export default RomaniaLens;
