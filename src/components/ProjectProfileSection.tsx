import { motion } from "framer-motion";
import {
  Clock,
  Coffee,
  Compass,
  Figma,
  GraduationCap,
  Layers,
  MapPin,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import type { DesignGoal, PortfolioMeta, TeamMember } from "../types/portfolio";

interface ProjectProfileSectionProps {
  meta: PortfolioMeta;
  designGoals: DesignGoal[];
  teamMembers: TeamMember[];
  onEditProfile: () => void;
}

function GoalIcon({ name }: { name: string }) {
  switch (name) {
    case "map-pin":
      return <MapPin className="h-6 w-6" />;
    case "layers":
      return <Layers className="h-6 w-6" />;
    case "coffee":
      return <Coffee className="h-6 w-6" />;
    default:
      return <Compass className="h-6 w-6" />;
  }
}

export function ProjectProfileSection({
  meta,
  designGoals,
  teamMembers,
  onEditProfile,
}: ProjectProfileSectionProps) {
  return (
    <section id="profil" className="pt-20 sm:pt-24">
      {/* Editorial Intro (Gonceng structure with Kopi Link palette & Poppins/Inter) */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center mb-14"
        >
          <span className="inline-block rounded-full bg-[#F6EEE7] border border-[#E8D5C4] px-4 py-1 font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#6F452B] mb-4">
            0. Profil Proyek · Studi Kasus Design Thinking
          </span>
          <h2 className="font-[Poppins] text-4xl sm:text-5xl font-extrabold text-[#3A2316] mb-5">
            {meta.overview_headline}{" "}
            <span className="text-[#E6A520]">{meta.overview_headline_accent}</span>
          </h2>
          <p className="text-base sm:text-lg text-[#4A433E] leading-relaxed">
            {meta.overview_lead}
          </p>
        </motion.div>

        {/* Timeline & Tools Cards (Gonceng 2-card row) + Course Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="kl-card p-6 flex items-center gap-4"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF6DF] text-[#946308]">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625B]">
                Timeline
              </p>
              <p className="font-[Poppins] text-lg font-bold text-[#3A2316]">
                {meta.timeline}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="kl-card p-6 flex items-center gap-4"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDF3E4] text-[#114D2C]">
              <Figma className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625B]">
                Tools
              </p>
              <p className="font-[Poppins] text-lg font-bold text-[#3A2316]">
                {meta.tools}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="kl-card p-6 flex items-center gap-4"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F6EEE7] text-[#6F452B]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B625B]">
                Dosen Pengampu
              </p>
              <p className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                {meta.lecturer_name}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Panduan UAS Required Project Profile Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="kl-card p-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EEE7] text-[#6F452B]">
                <Coffee className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                Produk, Fitur & Pengguna Sasaran
              </h3>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#4A433E]">
              <div>
                <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#6F452B] mb-1">
                  Produk & Fitur yang Dirancang
                </p>
                <p>{meta.product_summary}</p>
              </div>
              <div className="border-t border-[#E9E4DF] pt-4">
                <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#6F452B] mb-1">
                  Pengguna Sasaran
                </p>
                <p>{meta.target_users}</p>
              </div>
            </div>
          </div>

          <div className="kl-card p-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF6DF] text-[#946308]">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                Masalah Awal & Tujuan Perancangan
              </h3>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#4A433E]">
              <div>
                <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#B52A1F] mb-1">
                  Masalah Awal
                </p>
                <p>{meta.initial_problem}</p>
              </div>
              <div className="border-t border-[#E9E4DF] pt-4">
                <p className="font-[Poppins] text-xs font-bold uppercase tracking-wider text-[#1B7F45] mb-1">
                  Tujuan Perancangan
                </p>
                <p>{meta.design_goal_summary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members & Contributions (Panduan UAS Section B.1) */}
        <div className="kl-card p-7 mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6F452B] text-[#FFF6DF]">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-[Poppins] text-xl font-bold text-[#3A2316]">
                  Identitas & Kontribusi Anggota Kelompok
                </h3>
                <p className="text-xs text-[#6B625B]">
                  {meta.program_study} · {meta.institution} · Kelas {meta.creator_class}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onEditProfile}
              className="rounded-full border border-[#CFC7BF] bg-[#F8F5F2] px-4 py-1.5 font-[Poppins] text-xs font-semibold text-[#3A2316] hover:border-[#6F452B] hover:bg-[#F6EEE7] transition-colors cursor-pointer"
            >
              + Edit Anggota / NIM
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#E9E4DF] bg-[#F8F5F2]/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    {member.avatar_url ? (
                      <img
                        src={member.avatar_url}
                        alt={member.name}
                        className="h-11 w-11 rounded-full object-cover border border-[#D4B598]"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8D5C4] font-[Poppins] text-sm font-extrabold text-[#3A2316]">
                        {member.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-[Poppins] text-sm font-bold text-[#14110F] truncate">
                        {member.name}
                      </h4>
                      <p className="text-xs text-[#6B625B]">
                        NIM {member.nim} · {member.class_name}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF6DF] border border-[#FDE7B3] px-2.5 py-0.5 font-[Poppins] text-[11px] font-bold text-[#654305] mb-2.5">
                    <UserCheck className="h-3 w-3" />
                    {member.role}
                  </span>
                  <p className="text-xs leading-relaxed text-[#4A433E]">
                    {member.contribution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gonceng Dark "Kenapa Kopi Link?" + Design Goals Band */}
      <div className="relative overflow-hidden bg-[#22130C] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 88% 15%, rgba(230, 165, 32, 0.16) 0%, transparent 45%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-[Poppins] text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
                {meta.why_title}{" "}
                <span className="text-[#E6A520]">{meta.why_accent}</span>
              </h2>
              <p className="text-base sm:text-lg text-[#E8D5C4] leading-relaxed mb-5">
                {meta.why_p1}
              </p>
              <p className="text-base sm:text-lg text-[#CFC7BF] leading-relaxed">
                {meta.why_p2}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-[#E8D5C4]/15 bg-[#3A2316]/65 p-7 sm:p-9 backdrop-blur-md"
            >
              <h3 className="font-[Poppins] text-2xl font-bold text-white mb-7">
                Design Goals
              </h3>
              <div className="space-y-6">
                {designGoals.map((goal, idx) => (
                  <div key={goal.id} className="flex gap-4 items-start">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        idx === 0
                          ? "bg-[#E6A520] text-[#22130C]"
                          : idx === 1
                            ? "bg-[#DDF3E4] text-[#114D2C]"
                            : "bg-[#FDE7B3] text-[#543320]"
                      }`}
                    >
                      <GoalIcon name={goal.icon_name} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-[Poppins] text-lg font-bold text-white">
                          {goal.title}
                        </h4>
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FDE7B3]">
                          {goal.badge}
                        </span>
                      </div>
                      <p className="text-sm text-[#E8D5C4]/85 leading-relaxed">
                        {goal.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
