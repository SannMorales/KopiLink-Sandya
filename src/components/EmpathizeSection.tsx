import { motion } from "framer-motion";
import { ClipboardList, Eye, Lightbulb, MessageSquareQuote } from "lucide-react";
import type { EmpathizeItem, PortfolioArtifact } from "../types/portfolio";
import { ArtifactCard } from "./ArtifactCard";

interface EmpathizeSectionProps {
  items: EmpathizeItem[];
  artifacts: PortfolioArtifact[];
  onEditResource: (artifactId: number) => void;
}

export function EmpathizeSection({
  items,
  artifacts,
  onEditResource,
}: EmpathizeSectionProps) {
  const methodologies = items.filter((i) => i.category === "methodology");
  const insights = items.filter((i) => i.category === "insight");
  const evidences = items.filter(
    (i) => i.category === "interview" || i.category === "observation"
  );

  return (
    <section id="empathize" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="kl-section-title mb-4">1. Empathize</h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#6B625B]">
            Untuk memahami kebutuhan, kebiasaan, dan kesulitan nyata di lapangan, kami
            melibatkan pembeli kopi keliling dan pelaku UMKM kopi gerobak lokal melalui
            wawancara mendalam, observasi langsung, dan kuesioner singkat.
          </p>
        </motion.div>

        {/* Artifact Board (Gonceng-style full-width embed/image card) */}
        <div className="space-y-6 mb-12">
          {artifacts.map((artifact) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              onEditResource={onEditResource}
            />
          ))}
        </div>

        {/* 2-Column Gonceng Core Grid: Metodologi Riset & Key Interview Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="kl-card p-7 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6EEE7] text-[#6F452B]">
                <ClipboardList className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                Metodologi Riset & Partisipan
              </h3>
            </div>
            <div className="space-y-5">
              {methodologies.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-[#E9E4DF] bg-[#F8F5F2]/80 p-4"
                >
                  <span className="inline-block rounded-full bg-[#E8D5C4]/70 px-2.5 py-0.5 font-[Poppins] text-[11px] font-bold text-[#543320] mb-1.5">
                    {m.tag}
                  </span>
                  <h4 className="font-[Poppins] text-base font-bold text-[#14110F] mb-1">
                    {m.title}
                  </h4>
                  <p className="text-sm text-[#4A433E] mb-2">{m.description}</p>
                  {m.evidence_note && (
                    <p className="text-xs text-[#6B625B] italic">{m.evidence_note}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="kl-card p-7 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF6DF] text-[#946308]">
                <Lightbulb className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                Key Interview Insights
              </h3>
            </div>
            <div className="space-y-4">
              {insights.map((ins) => (
                <div
                  key={ins.id}
                  className="border-l-4 border-[#E6A520] pl-4 py-1"
                >
                  <h4 className="font-[Poppins] text-base font-bold text-[#6F452B]">
                    {ins.title}
                  </h4>
                  <p className="text-sm text-[#4A433E] mt-1">{ins.description}</p>
                  {ins.evidence_note && (
                    <p className="mt-1.5 inline-block rounded-md bg-[#F6EEE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#543320]">
                      → {ins.evidence_note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bukti Ringkasan Wawancara & Catatan Observasi (Panduan UAS Section B.2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {evidences.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-[#E8D5C4] bg-[#F6EEE7]/80 p-6"
            >
              <div className="flex items-center gap-2.5 mb-3">
                {ev.category === "interview" ? (
                  <MessageSquareQuote className="h-5 w-5 text-[#6F452B]" />
                ) : (
                  <Eye className="h-5 w-5 text-[#946308]" />
                )}
                <span className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#6F452B]">
                  {ev.tag}
                </span>
              </div>
              <h4 className="font-[Poppins] text-base font-bold text-[#3A2316] mb-2">
                {ev.title}
              </h4>
              <p className="text-sm text-[#4A433E] leading-relaxed mb-3">
                {ev.description}
              </p>
              <p className="text-xs font-medium text-[#6B625B]">
                <strong className="text-[#3A2316]">Penggunaan Temuan:</strong>{" "}
                {ev.evidence_note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
