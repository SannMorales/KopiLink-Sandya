import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  ImagePlus,
  MessageCircle,
  Sparkles,
  UserRound,
} from "lucide-react";
import type {
  PortfolioMeta,
  TestRevision,
  TestTask,
} from "../types/portfolio";

interface TestSectionProps {
  meta: PortfolioMeta;
  tasks: TestTask[];
  revisions: TestRevision[];
  onEditTestResources: () => void;
}

export function TestSection({
  meta,
  tasks,
  revisions,
  onEditTestResources,
}: TestSectionProps) {
  const susPercent = Math.min(100, Math.max(0, Number(meta.sus_score) || 0));

  return (
    <section id="test" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="kl-section-title mb-4">5. Test</h2>
          <p className="mx-auto max-w-3xl text-base sm:text-lg text-[#6B625B] mb-4">
            {meta.test_intro}
          </p>
          <div className="mx-auto max-w-3xl rounded-2xl border border-[#FDE7B3] bg-[#FFF6DF]/70 px-6 py-4 text-sm sm:text-base text-[#3A2316]">
            <strong className="font-[Poppins] text-[#6F452B]">
              Skenario Tugas Utama:{" "}
            </strong>
            {meta.test_example_task}
          </div>
        </motion.div>

        {/* Gonceng 2-column: Left = Tester Profile + SUS Score | Right = Metode Testing + Hasil Pengujian Task */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Tester Photo & Profile Card */}
            <div className="kl-card overflow-hidden">
              {meta.tester_photo_url ? (
                <img
                  src={meta.tester_photo_url}
                  alt={meta.tester_name}
                  className="h-64 w-full object-cover"
                />
              ) : (
                <div className="flex h-56 flex-col items-center justify-center bg-gradient-to-br from-[#F6EEE7] to-[#E8D5C4] px-6 text-center">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6F452B] text-[#FFF6DF] shadow-md">
                    <UserRound className="h-8 w-8" />
                  </div>
                  <p className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                    Dokumentasi Foto Usability Testing
                  </p>
                  <p className="text-xs text-[#6B625B] mt-1 mb-3">
                    Unggah foto sesi pengujian (identitas disamarkan) saat resource siap
                  </p>
                  <button
                    type="button"
                    onClick={onEditTestResources}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6F452B] px-3.5 py-1.5 font-[Poppins] text-xs font-bold text-white hover:bg-[#543320] cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Unggah Foto Tester
                  </button>
                </div>
              )}

              <div className="p-6">
                <h3 className="font-[Poppins] text-lg font-extrabold text-[#14110F]">
                  {meta.tester_name}
                </h3>
                <p className="text-sm text-[#6B625B] mb-2">{meta.tester_profile}</p>
                <p className="text-sm italic text-[#3A2316] border-l-4 border-[#E6A520] pl-3.5">
                  {meta.tester_quote}
                </p>
              </div>
            </div>

            {/* System Usability Scale (SUS) Card (Panduan UAS Section B.6) */}
            <div className="kl-card p-6 bg-gradient-to-br from-[#3A2316] to-[#22130C] text-white border-[#543320]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#E6A520]" />
                  <h3 className="font-[Poppins] text-base font-bold text-white">
                    System Usability Scale (SUS)
                  </h3>
                </div>
                <span className="rounded-full bg-[#DDF3E4] px-3 py-0.5 font-[Poppins] text-xs font-extrabold text-[#114D2C]">
                  {meta.sus_grade}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-[Poppins] text-5xl font-black text-[#FDE7B3]">
                  {meta.sus_score}
                </span>
                <span className="text-sm font-semibold text-[#E8D5C4]">/ 100</span>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-white/15 mb-4">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E6A520] to-[#1B7F45]"
                  style={{ width: `${susPercent}%` }}
                />
              </div>

              <p className="text-xs sm:text-sm text-[#E8D5C4] leading-relaxed">
                {meta.sus_interpretation}
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Metode Testing Card */}
            <div className="kl-card p-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EEE7] text-[#6F452B]">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                  Pelaksanaan & Metode Testing
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#4A433E]">
                <li>
                  <strong className="text-[#14110F]">Metode:</strong> {meta.test_method}
                </li>
                <li>
                  <strong className="text-[#14110F]">Teknik:</strong> {meta.test_technique}
                </li>
                <li>
                  <strong className="text-[#14110F]">Peserta:</strong> {meta.test_respondents}
                </li>
                <li>
                  <strong className="text-[#14110F]">Pencatatan Hasil:</strong>{" "}
                  {meta.test_recording_method}
                </li>
              </ul>
            </div>

            {/* Hasil Pengujian Task Table (Gonceng table style) */}
            <div className="kl-card p-7 flex-1">
              <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316] mb-5">
                Hasil Pengujian Task
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#F6EEE7] text-[#3A2316]">
                      <th className="rounded-l-xl px-4 py-3 font-[Poppins] font-bold">
                        Skenario Task
                      </th>
                      <th className="px-4 py-3 font-[Poppins] font-bold">Status</th>
                      <th className="px-4 py-3 font-[Poppins] font-bold">Sukses</th>
                      <th className="rounded-r-xl px-4 py-3 font-[Poppins] font-bold">
                        Catatan Pengamatan
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((t) => (
                      <tr
                        key={t.id}
                        className="border-b border-[#E9E4DF] last:border-none"
                      >
                        <td className="px-4 py-3.5 font-medium text-[#14110F]">
                          {t.task_name}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              t.status === "Berhasil"
                                ? "bg-[#DDF3E4] text-[#114D2C]"
                                : t.status === "Perlu Perbaikan"
                                  ? "bg-[#FFF6DF] text-[#654305]"
                                  : "bg-[#FDE4E1] text-[#8F2018]"
                            }`}
                          >
                            {t.status === "Berhasil" && (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            {t.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#6F452B]">
                          {t.completion_rate}
                        </td>
                        <td className="px-4 py-3.5 text-[#4A433E]">{t.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feedback Pengguna Q1 & Q2 (Gonceng card) */}
        <div className="kl-card p-7 sm:p-8 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF6DF] text-[#946308]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
              Feedback & Masukan Pengguna
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E9E4DF] bg-[#F8F5F2] p-5">
              <p className="font-[Poppins] text-sm font-bold text-[#3A2316] mb-2">
                {meta.test_q1_label}
              </p>
              <p className="text-sm italic text-[#4A433E] border-l-4 border-[#1B7F45] pl-3.5 leading-relaxed">
                {meta.test_q1_quote}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9E4DF] bg-[#F8F5F2] p-5">
              <p className="font-[Poppins] text-sm font-bold text-[#3A2316] mb-2">
                {meta.test_q2_label}
              </p>
              <p className="text-sm italic text-[#4A433E] border-l-4 border-[#E6A520] pl-3.5 leading-relaxed">
                {meta.test_q2_quote}
              </p>
            </div>
          </div>
        </div>

        {/* Perbandingan Desain Sebelum & Sesudah Revisi (Panduan UAS Section B.6) */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="font-[Poppins] text-2xl font-extrabold text-[#3A2316]">
                Perbandingan Sebelum & Sesudah Revisi
              </h3>
              <p className="text-sm text-[#6B625B]">
                Perubahan utama dikaitkan langsung dengan temuan pengujian serta
                keterangan untuk usulan perbaikan lanjutan.
              </p>
            </div>
            <button
              type="button"
              onClick={onEditTestResources}
              className="rounded-full border border-[#CFC7BF] bg-white px-4 py-2 font-[Poppins] text-xs font-bold text-[#3A2316] hover:border-[#6F452B] cursor-pointer"
            >
              Edit Data Revisi & Gambar
            </button>
          </div>

          <div className="space-y-6">
            {revisions.map((rev) => (
              <div key={rev.id} className="kl-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-xs font-semibold text-[#8A5A3B] mb-1">
                      {rev.finding_source}
                    </p>
                    <h4 className="font-[Poppins] text-lg font-bold text-[#14110F]">
                      {rev.title}
                    </h4>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-[Poppins] text-xs font-bold ${
                      rev.revision_status === "implemented"
                        ? "bg-[#DDF3E4] text-[#114D2C]"
                        : "bg-[#FFF6DF] border border-[#FDE7B3] text-[#654305]"
                    }`}
                  >
                    {rev.revision_status === "implemented" ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Sudah Diimplementasikan
                      </>
                    ) : (
                      <>
                        <Clock3 className="h-3.5 w-3.5" />
                        Masih Berupa Usulan Lanjutan
                      </>
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* BEFORE */}
                  <div className="rounded-2xl border border-[#FDE4E1] bg-[#FDE4E1]/25 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-md bg-[#B52A1F] px-2.5 py-0.5 font-[Poppins] text-[11px] font-bold uppercase text-white mb-2">
                        Before (Sebelum Revisi)
                      </span>
                      <p className="text-sm text-[#4A433E] leading-relaxed">
                        {rev.before_desc}
                      </p>
                    </div>
                    {rev.before_image_url && (
                      <div className="mx-auto w-44 rounded-2xl border-2 border-[#E9E4DF] bg-white overflow-hidden shadow-sm">
                        <img
                          src={rev.before_image_url}
                          alt={`Before - ${rev.title}`}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* AFTER */}
                  <div className="rounded-2xl border border-[#DDF3E4] bg-[#DDF3E4]/30 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-md bg-[#1B7F45] px-2.5 py-0.5 font-[Poppins] text-[11px] font-bold uppercase text-white mb-2">
                        {rev.revision_status === "implemented"
                          ? "After (Sesudah Revisi)"
                          : "Usulan Perbaikan (Next Iteration)"}
                      </span>
                      <p className="text-sm text-[#4A433E] leading-relaxed">
                        {rev.after_desc}
                      </p>
                    </div>
                    {rev.after_image_url && (
                      <div className="mx-auto w-44 rounded-2xl border-2 border-[#1B7F45]/30 bg-white overflow-hidden shadow-sm">
                        <img
                          src={rev.after_image_url}
                          alt={`After - ${rev.title}`}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kesimpulan Pengujian Card (Gonceng style) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-[#1B7F45]/25 bg-[#DDF3E4]/65 p-7"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <Sparkles className="h-5 w-5 text-[#114D2C]" />
            <h3 className="font-[Poppins] text-lg font-extrabold text-[#114D2C]">
              Kesimpulan Pengujian
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#14110F] leading-relaxed">
            {meta.test_conclusion}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
