import { useCallback, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Coffee } from "lucide-react";
import { DefineSection } from "./components/DefineSection";
import { EmpathizeSection } from "./components/EmpathizeSection";
import { HeroSection } from "./components/HeroSection";
import { IdeateSection } from "./components/IdeateSection";
import { Navbar } from "./components/Navbar";
import { ProjectProfileSection } from "./components/ProjectProfileSection";
import { PrototypeSection } from "./components/PrototypeSection";
import { ReflectionCreatorFooter } from "./components/ReflectionCreatorFooter";
import { ResourceManagerDrawer } from "./components/ResourceManagerDrawer";
import { TestSection } from "./components/TestSection";
import { deleteFeedback, fetchPortfolio, postFeedback } from "./lib/api";
import type { FullPortfolioData } from "./types/portfolio";

export default function App() {
  const [data, setData] = useState<FullPortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Resource manager drawer state
  const [managerOpen, setManagerOpen] = useState(false);
  const [managerTab, setManagerTab] = useState<string>("meta");
  const [focusArtifactId, setFocusArtifactId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const loadPortfolio = useCallback(async () => {
    try {
      const payload = await fetchPortfolio();
      setData(payload);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memuat data portofolio dari backend API."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPortfolio();
  }, [loadPortfolio]);

  const openManager = (tab = "meta", artifactId: number | null = null) => {
    setManagerTab(tab);
    setFocusArtifactId(artifactId);
    setManagerOpen(true);
  };

  const handleSaved = async (msg: string) => {
    await loadPortfolio();
    showToast(msg);
  };

  const handleSubmitFeedback = async (payload: {
    reviewer_name: string;
    reviewer_role: string;
    phase_focus: string;
    rating: number;
    comment: string;
  }) => {
    await postFeedback(payload);
    await loadPortfolio();
    showToast("Catatan reviewer berhasil tersimpan di SQLite.");
  };

  const handleDeleteFeedback = async (id: number) => {
    await deleteFeedback(id);
    await loadPortfolio();
    showToast("Catatan reviewer dihapus.");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5F2] text-[#3A2316] p-6">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6F452B] text-[#FDE7B3] animate-pulse shadow-lg">
          <Coffee className="h-8 w-8" />
        </div>
        <p className="font-[Poppins] text-lg font-bold">
          Memuat Portofolio Kopi Link...
        </p>
        <p className="text-xs text-[#6B625B] mt-1">
          Menghubungkan ke Express + SQLite Backend
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5F2] p-6 text-center">
        <div className="kl-card max-w-md p-8">
          <AlertCircle className="mx-auto mb-3 h-10 w-10 text-[#B52A1F]" />
          <h1 className="font-[Poppins] text-xl font-bold text-[#3A2316] mb-2">
            Backend API Belum Aktif
          </h1>
          <p className="text-sm text-[#4A433E] mb-5">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void loadPortfolio();
            }}
            className="kl-btn-primary cursor-pointer"
          >
            Coba Muat Ulang
          </button>
        </div>
      </div>
    );
  }

  const empathizeArtifacts = data.artifacts.filter((a) => a.phase === "empathize");
  const defineArtifacts = data.artifacts.filter((a) => a.phase === "define");
  const ideateArtifacts = data.artifacts.filter((a) => a.phase === "ideate");
  const prototypeArtifacts = data.artifacts.filter((a) => a.phase === "prototype");

  return (
    <div className="min-h-screen">
      <Navbar
        logoUrl={data.meta.hero_logo_url}
        onOpenManager={(t) => openManager(t || "meta", null)}
      />

      <main>
        <HeroSection meta={data.meta} />

        <ProjectProfileSection
          meta={data.meta}
          designGoals={data.designGoals}
          teamMembers={data.teamMembers}
          onEditProfile={() => openManager("team", null)}
        />

        <EmpathizeSection
          items={data.empathizeItems}
          artifacts={empathizeArtifacts}
          onEditResource={(id) => openManager("artifacts", id)}
        />

        <DefineSection
          items={data.defineItems}
          personas={data.personas}
          artifacts={defineArtifacts}
          onEditResource={(id) => openManager("artifacts", id)}
        />

        <IdeateSection
          items={data.ideateItems}
          artifacts={ideateArtifacts}
          onEditResource={(id) => openManager("artifacts", id)}
        />

        <PrototypeSection
          meta={data.meta}
          artifacts={prototypeArtifacts}
          scenarioSteps={data.scenarioSteps}
          onEditResource={(id) => openManager("artifacts", id)}
        />

        <TestSection
          meta={data.meta}
          tasks={data.testTasks}
          revisions={data.testRevisions}
          onEditTestResources={() => openManager("testing", null)}
        />

        <ReflectionCreatorFooter
          meta={data.meta}
          feedbacks={data.feedbacks}
          onSubmitFeedback={handleSubmitFeedback}
          onDeleteFeedback={handleDeleteFeedback}
        />
      </main>

      <ResourceManagerDrawer
        open={managerOpen}
        initialTab={managerTab}
        focusArtifactId={focusArtifactId}
        data={data}
        onClose={() => setManagerOpen(false)}
        onSaved={handleSaved}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[110] flex items-center gap-2 rounded-2xl bg-[#22130C] px-5 py-3.5 text-sm font-medium text-white shadow-2xl border border-[#E6A520]/40">
          <CheckCircle2 className="h-4 w-4 text-[#1B7F45]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
