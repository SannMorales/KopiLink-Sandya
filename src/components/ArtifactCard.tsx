import { useState } from "react";
import { ExternalLink, ImagePlus, Maximize2, X } from "lucide-react";
import type { PortfolioArtifact } from "../types/portfolio";

interface ArtifactCardProps {
  artifact: PortfolioArtifact;
  dark?: boolean;
  onEditResource: (artifactId: number) => void;
}

export function ArtifactCard({
  artifact,
  dark = false,
  onEditResource,
}: ArtifactCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <div
        className={`rounded-2xl overflow-hidden border transition-all ${
          dark
            ? "border-[#E8D5C4]/15 bg-[#2B1910] text-white shadow-xl"
            : "kl-card"
        }`}
      >
        {/* Header bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b ${
            dark ? "border-[#E8D5C4]/10" : "border-[#E9E4DF]"
          }`}
        >
          <div>
            <h3
              className={`font-[Poppins] text-lg font-bold ${
                dark ? "text-white" : "text-[#3A2316]"
              }`}
            >
              {artifact.title}
            </h3>
            {artifact.subtitle && (
              <p
                className={`text-xs ${
                  dark ? "text-[#E8D5C4]/75" : "text-[#6B625B]"
                }`}
              >
                {artifact.subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {artifact.external_url && (
              <a
                href={artifact.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  dark
                    ? "bg-white/10 text-[#FDE7B3] hover:bg-white/20"
                    : "bg-[#F6EEE7] text-[#6F452B] hover:bg-[#E8D5C4]"
                }`}
              >
                Buka Tautan
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onEditResource(artifact.id)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                dark
                  ? "bg-[#E6A520] text-[#22130C] hover:bg-[#F2BC48]"
                  : "border border-[#CFC7BF] bg-white text-[#3A2316] hover:border-[#6F452B]"
              }`}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              Pasang Resource
            </button>
          </div>
        </div>

        {/* Media Body: Image -> Figma Embed -> Clean Placeholder */}
        <div className={dark ? "bg-[#1B100A]" : "bg-[#F8F5F2]"}>
          {artifact.image_url ? (
            <div className="relative group">
              <img
                src={artifact.image_url}
                alt={artifact.title}
                className="w-full max-h-[480px] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#14110F]/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm opacity-90 hover:opacity-100 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Perbesar Gambar
              </button>
            </div>
          ) : artifact.embed_url ? (
            <div className="relative w-full h-[420px] sm:h-[460px]">
              <iframe
                title={artifact.title}
                src={artifact.embed_url}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div
                className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed ${
                  dark
                    ? "border-[#E6A520]/50 bg-[#3A2316]/60 text-[#FDE7B3]"
                    : "border-[#B88B64] bg-[#F6EEE7] text-[#6F452B]"
                }`}
              >
                <ImagePlus className="h-6 w-6" />
              </div>
              <p
                className={`font-[Poppins] text-sm font-bold mb-1 ${
                  dark ? "text-white" : "text-[#3A2316]"
                }`}
              >
                Slot Resource Siap Diisi ({artifact.title})
              </p>
              <p
                className={`max-w-md text-xs mb-4 ${
                  dark ? "text-[#E8D5C4]/75" : "text-[#6B625B]"
                }`}
              >
                Unggah tangkapan layar (PNG/JPG/SVG) atau tempel tautan Figma / FigJam Embed
                langsung melalui tombol <strong className="font-semibold">Pasang Resource</strong>{" "}
                ketika aset final Anda sudah siap.
              </p>
              <button
                type="button"
                onClick={() => onEditResource(artifact.id)}
                className="kl-btn-primary !py-2 !px-4 !text-xs cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                Unggah Gambar / Tempel Figma Embed
              </button>
            </div>
          )}
        </div>

        {/* Caption & Next-phase explanation (Panduan UAS Section C requirement!) */}
        <div
          className={`px-6 py-4 text-xs sm:text-sm space-y-2 border-t ${
            dark
              ? "border-[#E8D5C4]/10 text-[#E8D5C4]"
              : "border-[#E9E4DF] bg-white text-[#4A433E]"
          }`}
        >
          {artifact.caption && (
            <p>
              <strong className={dark ? "text-[#FDE7B3]" : "text-[#3A2316]"}>
                Keterangan Artefak:{" "}
              </strong>
              {artifact.caption}
            </p>
          )}
          {artifact.next_phase_impact && (
            <p>
              <strong className={dark ? "text-[#E6A520]" : "text-[#6F452B]"}>
                Keterkaitan ke Fase Berikutnya:{" "}
              </strong>
              {artifact.next_phase_impact}
            </p>
          )}
        </div>
      </div>

      {/* Lightbox modal */}
      {lightboxOpen && artifact.image_url && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14110F]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-[#14110F] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-3 right-3 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={artifact.image_url}
              alt={artifact.title}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
