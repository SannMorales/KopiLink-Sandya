import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Github,
  Instagram,
  Linkedin,
  MessageSquarePlus,
  Rocket,
  Send,
  Star,
  Trash2,
  UserRound,
} from "lucide-react";
import type { PortfolioMeta, ReviewerFeedback } from "../types/portfolio";

interface ReflectionCreatorFooterProps {
  meta: PortfolioMeta;
  feedbacks: ReviewerFeedback[];
  onSubmitFeedback: (payload: {
    reviewer_name: string;
    reviewer_role: string;
    phase_focus: string;
    rating: number;
    comment: string;
  }) => Promise<void>;
  onDeleteFeedback: (id: number) => Promise<void>;
}

export function ReflectionCreatorFooter({
  meta,
  feedbacks,
  onSubmitFeedback,
  onDeleteFeedback,
}: ReflectionCreatorFooterProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Dosen / Penguji");
  const [phaseFocus, setPhaseFocus] = useState("Umum");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setSubmitting(true);
    try {
      await onSubmitFeedback({
        reviewer_name: name,
        reviewer_role: role,
        phase_focus: phaseFocus,
        rating,
        comment,
      });
      setName("");
      setComment("");
      setRating(5);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 6: Refleksi & Hasil Akhir (Panduan UAS Section B.7) */}
      <section
        id="refleksi"
        className="py-20 sm:py-24 bg-[#F6EEE7]/80 border-y border-[#E9E4DF]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="kl-section-title mb-4">6. Refleksi & Hasil Akhir</h2>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#6B625B]">
              Ringkasan capaian perancangan Kopi Link, pembelajaran kunci sepanjang
              proses Design Thinking, serta arah pengembangan berikutnya.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="kl-card p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6EEE7] text-[#6F452B]">
                <Compass className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316] mb-2">
                Ringkasan Hasil Rancangan
              </h3>
              <p className="text-sm text-[#4A433E] leading-relaxed">
                {meta.reflection_summary}
              </p>
            </div>

            <div className="kl-card p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF6DF] text-[#946308]">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316] mb-2">
                Pelajaran yang Diperoleh
              </h3>
              <p className="text-sm text-[#4A433E] leading-relaxed">
                {meta.reflection_lessons}
              </p>
            </div>

            <div className="kl-card p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDF3E4] text-[#114D2C]">
                <Rocket className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316] mb-2">
                Pengembangan Selanjutnya
              </h3>
              <p className="text-sm text-[#4A433E] leading-relaxed">
                {meta.reflection_future}
              </p>
            </div>
          </div>

          {/* 1 Contoh Keputusan Desain yang Berubah Setelah Riset/Pengujian (Required by Panduan UAS!) */}
          <div className="kl-card p-7 sm:p-8 border-[#D4B598]">
            <span className="inline-block rounded-full bg-[#6F452B] px-3.5 py-1 font-[Poppins] text-xs font-bold text-white mb-3">
              Studi Perubahan Keputusan Desain
            </span>
            <h3 className="font-[Poppins] text-xl font-extrabold text-[#3A2316] mb-5">
              {meta.reflection_pivot_title}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch mb-5">
              <div className="lg:col-span-5 rounded-2xl border border-[#FDE4E1] bg-[#FDE4E1]/30 p-5">
                <p className="font-[Poppins] text-xs font-bold uppercase text-[#8F2018] mb-1.5">
                  Keputusan Awal
                </p>
                <p className="text-sm text-[#4A433E]">{meta.reflection_pivot_before}</p>
              </div>
              <div className="lg:col-span-1 flex items-center justify-center text-[#6F452B]">
                <ArrowRight className="h-6 w-6 rotate-90 lg:rotate-0" />
              </div>
              <div className="lg:col-span-5 rounded-2xl border border-[#DDF3E4] bg-[#DDF3E4]/40 p-5">
                <p className="font-[Poppins] text-xs font-bold uppercase text-[#114D2C] mb-1.5">
                  Keputusan Setelah Riset & Uji
                </p>
                <p className="text-sm text-[#14110F] font-medium">
                  {meta.reflection_pivot_after}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#4A433E] bg-[#F8F5F2] rounded-xl p-4 border border-[#E9E4DF]">
              <strong className="text-[#3A2316]">Alasan Perubahan: </strong>
              {meta.reflection_pivot_reason}
            </p>
          </div>
        </div>
      </section>

      {/* Creator Profile Section (Matching Gonceng's clean centered glass card) */}
      <section
        className="py-20 sm:py-24 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #F8F5F2 0%, #F6EEE7 100%)",
        }}
      >
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#E6A520]/15 blur-[80px]" />
        <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
          <h2 className="kl-section-title mb-10">Creator Profile</h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="kl-card mx-auto max-w-2xl p-8 sm:p-10 text-center bg-white/90 backdrop-blur-md mb-14"
          >
            <div className="mx-auto mb-5 h-36 w-36 overflow-hidden rounded-3xl border-4 border-[#F6EEE7] shadow-xl bg-[#E8D5C4] flex items-center justify-center">
              {meta.creator_avatar_url ? (
                <img
                  src={meta.creator_avatar_url}
                  alt={meta.creator_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound className="h-16 w-16 text-[#6F452B]" />
              )}
            </div>

            <h3 className="font-[Poppins] text-2xl sm:text-3xl font-extrabold text-[#3A2316] mb-1">
              {meta.creator_name}
            </h3>
            <p className="font-[Poppins] text-sm font-bold text-[#8A5A3B] mb-2">
              {meta.creator_nim} · {meta.creator_class} · {meta.creator_role}
            </p>
            <p className="mx-auto max-w-xl text-sm text-[#4A433E] leading-relaxed mb-6">
              {meta.creator_contribution}
            </p>

            <div className="flex items-center justify-center gap-3">
              {[
                { icon: Linkedin, href: meta.creator_linkedin, label: "LinkedIn" },
                { icon: Instagram, href: meta.creator_instagram, label: "Instagram" },
                { icon: Github, href: meta.creator_github, label: "GitHub" },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E9E4DF] bg-white text-[#3A2316] shadow-sm transition-all hover:-translate-y-1 hover:bg-[#6F452B] hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Fullstack Reviewer Feedback / Catatan Dosen Section (Persisted to SQLite!) */}
          <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-7">
            <form
              onSubmit={handleSubmit}
              className="kl-card p-7 lg:col-span-5 space-y-4"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <MessageSquarePlus className="h-5 w-5 text-[#6F452B]" />
                <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316]">
                  Catatan & Masukan Reviewer
                </h3>
              </div>
              <p className="text-xs text-[#6B625B]">
                Dosen atau penguji dapat meninggalkan evaluasi per fase yang tersimpan
                langsung di database SQLite.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#3A2316] mb-1">
                  Nama Reviewer
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Ibu Rahmania / Penguji"
                  className="w-full rounded-xl border border-[#CFC7BF] bg-[#F8F5F2] px-3.5 py-2.5 text-sm text-[#14110F] focus:border-[#6F452B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3A2316] mb-1">
                    Peran
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-[#CFC7BF] bg-[#F8F5F2] px-3 py-2.5 text-sm text-[#14110F] focus:border-[#6F452B] focus:outline-none"
                  >
                    <option value="Dosen / Penguji">Dosen / Penguji</option>
                    <option value="Peer Review">Peer Review</option>
                    <option value="Pengguna / Tester">Pengguna / Tester</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3A2316] mb-1">
                    Fase
                  </label>
                  <select
                    value={phaseFocus}
                    onChange={(e) => setPhaseFocus(e.target.value)}
                    className="w-full rounded-xl border border-[#CFC7BF] bg-[#F8F5F2] px-3 py-2.5 text-sm text-[#14110F] focus:border-[#6F452B] focus:outline-none"
                  >
                    <option value="Umum">Umum</option>
                    <option value="Empathize">Empathize</option>
                    <option value="Define">Define</option>
                    <option value="Ideate">Ideate</option>
                    <option value="Prototype">Prototype</option>
                    <option value="Test">Test</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3A2316] mb-1">
                  Penilaian ({rating}/5)
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? "fill-[#E6A520] text-[#E6A520]"
                            : "text-[#CFC7BF]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3A2316] mb-1">
                  Komentar / Evaluasi
                </label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tulis catatan atau saran perbaikan untuk studi kasus Kopi Link..."
                  className="w-full rounded-xl border border-[#CFC7BF] bg-[#F8F5F2] px-3.5 py-2.5 text-sm text-[#14110F] focus:border-[#6F452B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="kl-btn-primary w-full !py-2.5 cursor-pointer disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Menyimpan..." : "Kirim Catatan"}
              </button>
            </form>

            <div className="kl-card p-7 lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-[Poppins] text-lg font-bold text-[#3A2316]">
                  Daftar Catatan Masuk ({feedbacks.length})
                </h3>
                <span className="rounded-full bg-[#DDF3E4] px-3 py-1 text-[11px] font-bold text-[#114D2C]">
                  SQLite Live
                </span>
              </div>

              <div className="space-y-3.5 max-h-[400px] overflow-y-auto pr-1">
                {feedbacks.length === 0 ? (
                  <p className="text-sm text-[#6B625B] py-8 text-center">
                    Belum ada catatan reviewer. Jadilah yang pertama memberi masukan!
                  </p>
                ) : (
                  feedbacks.map((fb) => (
                    <div
                      key={fb.id}
                      className="rounded-2xl border border-[#E9E4DF] bg-[#F8F5F2] p-4"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-[Poppins] text-sm font-bold text-[#14110F]">
                              {fb.reviewer_name}
                            </span>
                            <span className="rounded-full bg-[#FFF6DF] px-2 py-0.5 text-[10px] font-bold text-[#654305]">
                              {fb.reviewer_role}
                            </span>
                            <span className="rounded-full bg-[#E8D5C4]/70 px-2 py-0.5 text-[10px] font-bold text-[#543320]">
                              {fb.phase_focus}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < fb.rating
                                    ? "fill-[#E6A520] text-[#E6A520]"
                                    : "text-[#CFC7BF]"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteFeedback(fb.id)}
                          title="Hapus catatan"
                          className="rounded-lg p-1.5 text-[#6B625B] hover:bg-[#FDE4E1] hover:text-[#B52A1F] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-[#4A433E] leading-relaxed">
                        {fb.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gonceng-style Giant Submerged Wordmark Footer in Kopi Link Espresso */}
      <footer className="relative overflow-hidden bg-[#22130C] pt-14 pb-0 text-[#E8D5C4] flex flex-col items-center justify-center">
        <div className="relative z-10 mx-auto max-w-6xl px-5 text-center mb-3">
          <p className="text-sm text-[#E8D5C4]/85">
            Designed with <span className="text-[#E6A520]">♥</span> by{" "}
            <strong className="font-[Poppins] text-white">{meta.creator_name}</strong> ·{" "}
            {meta.program_study} · {meta.institution}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="select-none pointer-events-none font-[Poppins] font-black leading-[0.78] tracking-[-0.04em] text-[#F6EEE7]/20 whitespace-nowrap translate-y-[14%]"
          style={{ fontSize: "clamp(4.5rem, 18vw, 18rem)" }}
        >
          {meta.brand_name}
        </motion.div>
      </footer>
    </>
  );
}
