import { useEffect, useState, type ChangeEvent } from "react";
import {
  CheckCircle2,
  ImagePlus,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  createTeamMember,
  deleteTeamMember,
  updateArtifact,
  updatePortfolioMeta,
  updateRevision,
  uploadResourceImage,
} from "../lib/api";
import type { FullPortfolioData } from "../types/portfolio";

interface ResourceManagerDrawerProps {
  open: boolean;
  initialTab?: string;
  focusArtifactId?: number | null;
  data: FullPortfolioData;
  onClose: () => void;
  onSaved: (message: string) => Promise<void>;
}

type ManagerTab = "meta" | "team" | "artifacts" | "testing";

export function ResourceManagerDrawer({
  open,
  initialTab = "meta",
  focusArtifactId = null,
  data,
  onClose,
  onSaved,
}: ResourceManagerDrawerProps) {
  const [tab, setTab] = useState<ManagerTab>("meta");
  const [busy, setBusy] = useState(false);

  // Meta editable form
  const [metaForm, setMetaForm] = useState(data.meta);

  // Team new member form
  const [newMember, setNewMember] = useState({
    name: "",
    nim: "",
    class_name: data.meta.creator_class,
    role: "",
    contribution: "",
    avatar_url: "",
  });

  // Artifacts state
  const [selectedArtifactId, setSelectedArtifactId] = useState<number>(
    data.artifacts[0]?.id ?? 0
  );
  const [artifactDraft, setArtifactDraft] = useState({
    title: "",
    subtitle: "",
    caption: "",
    next_phase_impact: "",
    embed_url: "",
    image_url: "",
    external_url: "",
  });

  // Revisions state
  const [selectedRevId, setSelectedRevId] = useState<number>(
    data.testRevisions[0]?.id ?? 0
  );
  const [revDraft, setRevDraft] = useState({
    title: "",
    finding_source: "",
    before_desc: "",
    after_desc: "",
    before_image_url: "",
    after_image_url: "",
    revision_status: "implemented" as "implemented" | "proposed",
  });

  useEffect(() => {
    if (!open) return;
    setMetaForm(data.meta);
    if (
      initialTab === "meta" ||
      initialTab === "team" ||
      initialTab === "artifacts" ||
      initialTab === "testing"
    ) {
      setTab(initialTab);
    }
    if (focusArtifactId) {
      setTab("artifacts");
      setSelectedArtifactId(focusArtifactId);
    }
  }, [open, initialTab, focusArtifactId, data.meta]);

  useEffect(() => {
    const found = data.artifacts.find((a) => a.id === selectedArtifactId);
    if (found) {
      setArtifactDraft({
        title: found.title,
        subtitle: found.subtitle,
        caption: found.caption,
        next_phase_impact: found.next_phase_impact,
        embed_url: found.embed_url,
        image_url: found.image_url,
        external_url: found.external_url,
      });
    }
  }, [selectedArtifactId, data.artifacts]);

  useEffect(() => {
    const found = data.testRevisions.find((r) => r.id === selectedRevId);
    if (found) {
      setRevDraft({
        title: found.title,
        finding_source: found.finding_source,
        before_desc: found.before_desc,
        after_desc: found.after_desc,
        before_image_url: found.before_image_url,
        after_image_url: found.after_image_url,
        revision_status: found.revision_status,
      });
    }
  }, [selectedRevId, data.testRevisions]);

  if (!open) return null;

  const handleUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const uploaded = await uploadResourceImage(file);
      onUrl(uploaded.url);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleSaveMeta = async () => {
    setBusy(true);
    try {
      await updatePortfolioMeta(metaForm);
      await onSaved("Identitas, tautan Figma & konfigurasi portofolio disimpan.");
    } finally {
      setBusy(false);
    }
  };

  const handleAddMember = async () => {
    if (!newMember.name.trim() || !newMember.role.trim()) return;
    setBusy(true);
    try {
      await createTeamMember(newMember);
      setNewMember({
        name: "",
        nim: "",
        class_name: metaForm.creator_class,
        role: "",
        contribution: "",
        avatar_url: "",
      });
      await onSaved("Anggota kelompok berhasil ditambahkan.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMember = async (id: number) => {
    setBusy(true);
    try {
      await deleteTeamMember(id);
      await onSaved("Anggota kelompok dihapus.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveArtifact = async () => {
    if (!selectedArtifactId) return;
    setBusy(true);
    try {
      await updateArtifact(selectedArtifactId, artifactDraft);
      await onSaved("Resource artefak berhasil diperbarui.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveRevision = async () => {
    if (!selectedRevId) return;
    setBusy(true);
    try {
      await updateRevision(selectedRevId, revDraft);
      await onSaved("Data revisi Before/After berhasil diperbarui.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-[#14110F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-[#F8F5F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E9E4DF] bg-[#3A2316] px-6 py-4 text-white">
          <div>
            <h2 className="font-[Poppins] text-lg font-extrabold text-white">
              Resource & Konten Manager
            </h2>
            <p className="text-xs text-[#E8D5C4]">
              Unggah gambar, pasang embed Figma, atau ubah identitas — langsung tersimpan di SQLite.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-[#E9E4DF] bg-white px-6 py-3">
          {(
            [
              ["meta", "Identitas & Figma"],
              ["team", "Anggota Kelompok"],
              ["artifacts", "Artefak & Embed"],
              ["testing", "Testing, SUS & Revisi"],
            ] as [ManagerTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-3.5 py-1.5 font-[Poppins] text-xs font-bold transition-colors cursor-pointer ${
                tab === key
                  ? "bg-[#6F452B] text-white"
                  : "bg-[#F6EEE7] text-[#4A433E] hover:bg-[#E8D5C4]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === "meta" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Nama Pembuat / Creator
                  </label>
                  <input
                    type="text"
                    value={metaForm.creator_name}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    NIM
                  </label>
                  <input
                    type="text"
                    value={metaForm.creator_nim}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_nim: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Kelas
                  </label>
                  <input
                    type="text"
                    value={metaForm.creator_class}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_class: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Timeline Proyek
                  </label>
                  <input
                    type="text"
                    value={metaForm.timeline}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, timeline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Upload Logo & Creator Avatar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E9E4DF] bg-white p-4">
                  <p className="text-xs font-bold text-[#3A2316] mb-2">
                    Logo Aplikasi (Opsional)
                  </p>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6EEE7] px-3 py-2 text-xs font-semibold text-[#6F452B] hover:bg-[#E8D5C4] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    Unggah Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setMetaForm((m) => ({ ...m, hero_logo_url: url }))
                        )
                      }
                    />
                  </label>
                  {metaForm.hero_logo_url && (
                    <p className="mt-2 text-[11px] text-[#1B7F45] truncate">
                      ✓ {metaForm.hero_logo_url}
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-[#E9E4DF] bg-white p-4">
                  <p className="text-xs font-bold text-[#3A2316] mb-2">
                    Foto Profil Creator
                  </p>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6EEE7] px-3 py-2 text-xs font-semibold text-[#6F452B] hover:bg-[#E8D5C4] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    Unggah Foto Profil
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setMetaForm((m) => ({ ...m, creator_avatar_url: url }))
                        )
                      }
                    />
                  </label>
                  {metaForm.creator_avatar_url && (
                    <p className="mt-2 text-[11px] text-[#1B7F45] truncate">
                      ✓ {metaForm.creator_avatar_url}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2316] mb-1">
                  Tautan Figma Prototype (Full Screen)
                </label>
                <input
                  type="url"
                  value={metaForm.figma_prototype_url}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, figma_prototype_url: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3A2316] mb-1">
                  Tautan Figma Embed URL (iframe src)
                </label>
                <input
                  type="url"
                  value={metaForm.figma_prototype_embed_url}
                  onChange={(e) =>
                    setMetaForm({
                      ...metaForm,
                      figma_prototype_embed_url: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={metaForm.creator_linkedin}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_linkedin: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={metaForm.creator_instagram}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_instagram: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={metaForm.creator_github}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, creator_github: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleSaveMeta}
                className="kl-btn-primary w-full cursor-pointer disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {busy ? "Menyimpan..." : "Simpan Identitas & Link Figma"}
              </button>
            </div>
          )}

          {tab === "team" && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                {data.teamMembers.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E9E4DF] bg-white p-4"
                  >
                    <div>
                      <p className="font-[Poppins] text-sm font-bold text-[#14110F]">
                        {m.name}{" "}
                        <span className="text-xs font-normal text-[#6B625B]">
                          ({m.nim} · {m.class_name})
                        </span>
                      </p>
                      <p className="text-xs font-semibold text-[#8A5A3B]">{m.role}</p>
                      <p className="text-xs text-[#4A433E] mt-1">{m.contribution}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDeleteMember(m.id)}
                      className="rounded-lg p-1.5 text-[#6B625B] hover:bg-[#FDE4E1] hover:text-[#B52A1F] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#E8D5C4] bg-white p-5 space-y-3">
                <h3 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                  Tambah Anggota Kelompok
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={newMember.name}
                    onChange={(e) =>
                      setNewMember({ ...newMember, name: e.target.value })
                    }
                    className="rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="NIM"
                    value={newMember.nim}
                    onChange={(e) =>
                      setNewMember({ ...newMember, nim: e.target.value })
                    }
                    className="rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Peran (contoh: UX Researcher / UI Designer)"
                  value={newMember.role}
                  onChange={(e) =>
                    setNewMember({ ...newMember, role: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Kontribusi pada proyek..."
                  value={newMember.contribution}
                  onChange={(e) =>
                    setNewMember({ ...newMember, contribution: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleAddMember}
                  className="kl-btn-primary w-full !py-2.5 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Anggota
                </button>
              </div>
            </div>
          )}

          {tab === "artifacts" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#3A2316] mb-1">
                  Pilih Slot Artefak
                </label>
                <select
                  value={selectedArtifactId}
                  onChange={(e) => setSelectedArtifactId(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CFC7BF] bg-white px-3.5 py-2.5 text-sm font-medium"
                >
                  {data.artifacts.map((art) => (
                    <option key={art.id} value={art.id}>
                      [{art.phase.toUpperCase()}] {art.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Judul Artefak
                  </label>
                  <input
                    type="text"
                    value={artifactDraft.title}
                    onChange={(e) =>
                      setArtifactDraft({ ...artifactDraft, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Unggah Gambar / Screenshot (PNG, JPG, WEBP, SVG)
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#6F452B] px-4 py-2 text-xs font-bold text-white hover:bg-[#543320] cursor-pointer">
                      <ImagePlus className="h-4 w-4" />
                      Pilih File Gambar
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(e, (url) =>
                            setArtifactDraft((d) => ({ ...d, image_url: url }))
                          )
                        }
                      />
                    </label>
                    {artifactDraft.image_url && (
                      <button
                        type="button"
                        onClick={() =>
                          setArtifactDraft({ ...artifactDraft, image_url: "" })
                        }
                        className="text-xs font-semibold text-[#B52A1F] hover:underline cursor-pointer"
                      >
                        Hapus Gambar
                      </button>
                    )}
                  </div>
                  {artifactDraft.image_url && (
                    <p className="mt-1.5 text-xs text-[#1B7F45] flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Terpasang: {artifactDraft.image_url}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Atau Tempel URL Figma / FigJam Embed (https://embed.figma.com/...)
                  </label>
                  <input
                    type="url"
                    placeholder="https://embed.figma.com/board/..."
                    value={artifactDraft.embed_url}
                    onChange={(e) =>
                      setArtifactDraft({ ...artifactDraft, embed_url: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Keterangan Artefak (Caption)
                  </label>
                  <textarea
                    rows={2}
                    value={artifactDraft.caption}
                    onChange={(e) =>
                      setArtifactDraft({ ...artifactDraft, caption: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3A2316] mb-1">
                    Bagaimana Hasilnya Digunakan di Fase Berikutnya
                  </label>
                  <textarea
                    rows={2}
                    value={artifactDraft.next_phase_impact}
                    onChange={(e) =>
                      setArtifactDraft({
                        ...artifactDraft,
                        next_phase_impact: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSaveArtifact}
                  className="kl-btn-primary w-full cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Simpan Perubahan Artefak
                </button>
              </div>
            </div>
          )}

          {tab === "testing" && (
            <div className="space-y-6">
              {/* Tester & SUS Section */}
              <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5 space-y-3">
                <h3 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                  Data Peserta Uji & Skor SUS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Nama / Inisial Tester
                    </label>
                    <input
                      type="text"
                      value={metaForm.tester_name}
                      onChange={(e) =>
                        setMetaForm({ ...metaForm, tester_name: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Skor SUS (0–100)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={metaForm.sus_score}
                      onChange={(e) =>
                        setMetaForm({
                          ...metaForm,
                          sus_score: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Foto Dokumentasi Usability Testing
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6EEE7] px-3 py-2 text-xs font-bold text-[#6F452B] hover:bg-[#E8D5C4] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    Unggah Foto Tester
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setMetaForm((m) => ({ ...m, tester_photo_url: url }))
                        )
                      }
                    />
                  </label>
                  {metaForm.tester_photo_url && (
                    <span className="ml-2 text-xs text-[#1B7F45]">
                      ✓ {metaForm.tester_photo_url}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSaveMeta}
                  className="kl-btn-primary w-full !py-2 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Simpan Data Testing & SUS
                </button>
              </div>

              {/* Revisions Editor */}
              <div className="rounded-2xl border border-[#E9E4DF] bg-white p-5 space-y-3">
                <h3 className="font-[Poppins] text-sm font-bold text-[#3A2316]">
                  Edit Revisi Before / After
                </h3>
                <select
                  value={selectedRevId}
                  onChange={(e) => setSelectedRevId(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-sm"
                >
                  {data.testRevisions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={revDraft.before_desc}
                  onChange={(e) =>
                    setRevDraft({ ...revDraft, before_desc: e.target.value })
                  }
                  placeholder="Deskripsi Before"
                  className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  value={revDraft.after_desc}
                  onChange={(e) =>
                    setRevDraft({ ...revDraft, after_desc: e.target.value })
                  }
                  placeholder="Deskripsi After"
                  className="w-full rounded-xl border border-[#CFC7BF] px-3 py-2 text-xs"
                />
                <div className="flex flex-wrap gap-3">
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#FDE4E1] px-3 py-1.5 text-xs font-bold text-[#8F2018] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Before
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setRevDraft((r) => ({ ...r, before_image_url: url }))
                        )
                      }
                    />
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#DDF3E4] px-3 py-1.5 text-xs font-bold text-[#114D2C] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    Upload After
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setRevDraft((r) => ({ ...r, after_image_url: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSaveRevision}
                  className="kl-btn-secondary w-full !py-2 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Simpan Revisi Before/After
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
