import initialPortfolioData from "../data/portfolioData.json";
import type {
  FullPortfolioData,
  PortfolioArtifact,
  PortfolioMeta,
  ReviewerFeedback,
  TeamMember,
  TestRevision,
} from "../types/portfolio";

const STORAGE_KEY = "kopi_link_portfolio_static_v1";

function cloneInitialData(): FullPortfolioData {
  return JSON.parse(JSON.stringify(initialPortfolioData)) as FullPortfolioData;
}

function readStore(): FullPortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as FullPortfolioData;
    }
  } catch {
    // Ignore storage errors and fall back to bundled snapshot
  }
  return cloneInitialData();
}

function writeStore(data: FullPortfolioData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota / private mode storage errors
  }
}

function nextId(items: Array<{ id: number }>): number {
  return items.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;
}

function nextSortOrder(items: Array<{ sort_order: number }>): number {
  return items.reduce((max, item) => (item.sort_order > max ? item.sort_order : max), 0) + 1;
}

export async function fetchPortfolio(): Promise<FullPortfolioData> {
  return readStore();
}

export async function updatePortfolioMeta(
  patch: Partial<PortfolioMeta>
): Promise<PortfolioMeta> {
  const store = readStore();
  store.meta = { ...store.meta, ...patch };
  writeStore(store);
  return store.meta;
}

export async function createTeamMember(
  payload: Omit<TeamMember, "id" | "sort_order">
): Promise<TeamMember> {
  const store = readStore();
  const created: TeamMember = {
    ...payload,
    id: nextId(store.teamMembers),
    sort_order: nextSortOrder(store.teamMembers),
  };
  store.teamMembers.push(created);
  writeStore(store);
  return created;
}

export async function updateTeamMember(
  id: number,
  patch: Partial<TeamMember>
): Promise<TeamMember> {
  const store = readStore();
  const idx = store.teamMembers.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error("Anggota tidak ditemukan.");
  store.teamMembers[idx] = { ...store.teamMembers[idx], ...patch };
  writeStore(store);
  return store.teamMembers[idx];
}

export async function deleteTeamMember(id: number): Promise<void> {
  const store = readStore();
  store.teamMembers = store.teamMembers.filter((m) => m.id !== id);
  writeStore(store);
}

export async function updateArtifact(
  id: number,
  patch: Partial<PortfolioArtifact>
): Promise<PortfolioArtifact> {
  const store = readStore();
  const idx = store.artifacts.findIndex((a) => a.id === id);
  if (idx === -1) throw new Error("Artefak tidak ditemukan.");
  store.artifacts[idx] = { ...store.artifacts[idx], ...patch };
  writeStore(store);
  return store.artifacts[idx];
}

export async function createArtifact(
  payload: Omit<PortfolioArtifact, "id" | "slot_key" | "sort_order">
): Promise<PortfolioArtifact> {
  const store = readStore();
  const created: PortfolioArtifact = {
    ...payload,
    id: nextId(store.artifacts),
    slot_key: `${payload.phase}_${Date.now()}`,
    sort_order: nextSortOrder(store.artifacts),
  };
  store.artifacts.push(created);
  writeStore(store);
  return created;
}

export async function updateRevision(
  id: number,
  patch: Partial<TestRevision>
): Promise<TestRevision> {
  const store = readStore();
  const idx = store.testRevisions.findIndex((r) => r.id === id);
  if (idx === -1) throw new Error("Data revisi tidak ditemukan.");
  store.testRevisions[idx] = { ...store.testRevisions[idx], ...patch };
  writeStore(store);
  return store.testRevisions[idx];
}

export async function postFeedback(payload: {
  reviewer_name: string;
  reviewer_role: string;
  phase_focus: string;
  rating: number;
  comment: string;
}): Promise<ReviewerFeedback> {
  const store = readStore();
  const created: ReviewerFeedback = {
    id: nextId(store.feedbacks),
    reviewer_name: payload.reviewer_name.trim(),
    reviewer_role: payload.reviewer_role.trim() || "Dosen / Penguji",
    phase_focus: payload.phase_focus.trim() || "Umum",
    rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
    comment: payload.comment.trim(),
    created_at: new Date().toISOString(),
  };
  store.feedbacks.unshift(created);
  writeStore(store);
  return created;
}

export async function deleteFeedback(id: number): Promise<void> {
  const store = readStore();
  store.feedbacks = store.feedbacks.filter((f) => f.id !== id);
  writeStore(store);
}

export async function uploadResourceImage(
  file: File
): Promise<{ url: string; filename: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        url: String(reader.result || ""),
        filename: file.name,
      });
    };
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.readAsDataURL(file);
  });
}
