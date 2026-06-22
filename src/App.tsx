import React, { useState, useEffect } from "react";
import { Project, HOSPITAL_TEMPLATES } from "./types";
import Header from "./components/Header";
import HomeView from "./components/HomeView";
import FormView from "./components/FormView";
import TopicSelectionView from "./components/TopicSelectionView";
import ProposalView from "./components/ProposalView";
import ReviewView from "./components/ReviewView";
import KnowledgeGraphView from "./components/KnowledgeGraphView";
import SuccessLibraryView from "./components/SuccessLibraryView";
import ProcurementView from "./components/ProcurementView";
import ChatSandboxView from "./components/ChatSandboxView";
import { LayoutGrid, Network, BookOpen, Building, MessageSquare, Plus } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"workspace" | "graph" | "library" | "procure" | "chat">("workspace");
  const [view, setView] = useState<"home" | "form" | "topics" | "proposal" | "review">("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // Loading & triggering states
  const [saving, setSaving] = useState(false);
  const [isGeneratingTopics, setIsGeneratingTopics] = useState(false);
  const [isGeneratingProposal, setIsGeneratingProposal] = useState(false);
  const [isGeneratingReview, setIsGeneratingReview] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Active Project helper
  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  // 1. Initial boot: fetch projects from database
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const list = await res.json();
          setProjects(list);
        }
      } catch (err) {
        console.error("Failed to load clinical projects list:", err);
      }
    };
    fetchProjects();
  }, []);

  // 2. Core action: Create a brand new project
  const handleCreateProject = async (templateId?: string) => {
    // Determine default hospital matching selected template if applicable
    let hospitalName = "";
    let category = "";
    if (templateId) {
      const tpl = HOSPITAL_TEMPLATES.find((t) => t.id === templateId);
      if (tpl) {
        hospitalName = tpl.name.split("模板")?.[0] || tpl.name;
        category = "院级重点科研专项、自主临床探索方向";
      }
    }

    const payload = {
      doctorInfo: { name: "", department: "", title: "", education: "" },
      fundConfig: { hospitalName, category, deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] },
      researchBaseInfo: { diseaseName: "", clinicalProblem: "", dataSource: "", sampleSize: "" },
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const newProj = await res.json();
        setProjects((prev) => [newProj, ...prev]);
        setActiveProjectId(newProj.id);
        setView("form");
      }
    } catch (err) {
      console.error("Failed to insert new project record on serverdb:", err);
    }
  };

  // 3. Core action: Update / save project on server
  const handleUpdateProject = async (updatedFields: Partial<Project>) => {
    if (!activeProjectId) return;

    // Fast state sync on UI side
    setProjects((prev) =>
      prev.map((p) => (p.id === activeProjectId ? { ...p, ...updatedFields } : p))
    );

    // Trigger asynchronous background persist
    setSaving(true);
    try {
      const currentFullProject = projects.find((p) => p.id === activeProjectId);
      if (!currentFullProject) return;

      const merged = { ...currentFullProject, ...updatedFields };

      const res = await fetch(`/api/projects/${activeProjectId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(merged),
      });

      if (!res.ok) {
        console.warn("Server persist warning");
      }
    } catch (err) {
      console.error("Auto save failed:", err);
    } finally {
      // Debounce or slightly hold saving indicator feedback
      setTimeout(() => {
        setSaving(false);
      }, 500);
    }
  };

  // 4. Core action: Delete a project
  const handleDeleteProject = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("确定要删除这档基金申报项目吗？（删除后不可恢复）")) return;

    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        if (activeProjectId === id) {
          setActiveProjectId(null);
          setView("home");
        }
      }
    } catch (err) {
      console.error("Delete record failed:", err);
    }
  };

  // 5. Transition triggering: Step 1 -> Step 2: Generates Titles
  const handleGenerateTopics = async () => {
    if (!activeProject) return;
    setIsGeneratingTopics(true);

    try {
      const res = await fetch("/api/gemini/generate-topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorInfo: activeProject.doctorInfo,
          fundConfig: activeProject.fundConfig,
          researchBaseInfo: activeProject.researchBaseInfo,
        }),
      });

      if (res.ok) {
        const topics = await res.json();
        // Update both container state & DB
        await handleUpdateProject({
          generatedTopics: topics,
          selectedTitle: topics.titles?.[0] || "",
          selectedScientificProblem: topics.scientificProblems?.[0] || "",
          selectedInnovation: topics.innovations?.[0] || "",
        });
        setView("topics");
      } else {
        alert("选题生成失败，请核对网络及临床背景文本是否敏感后重试。");
      }
    } catch (error) {
      console.error("Topics generation errored out:", error);
      alert("AI 选题超时，请稍后刷新重试。");
    } finally {
      setIsGeneratingTopics(false);
    }
  };

  // 6. Transition triggering: Step 2 -> Step 3: Writes proposal body
  const handleGenerateProposal = async () => {
    if (!activeProject) return;
    setIsGeneratingProposal(true);

    try {
      const res = await fetch("/api/gemini/generate-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorInfo: activeProject.doctorInfo,
          fundConfig: activeProject.fundConfig,
          researchBaseInfo: activeProject.researchBaseInfo,
          selectedTitle: activeProject.selectedTitle,
          selectedScientificProblem: activeProject.selectedScientificProblem,
          selectedInnovation: activeProject.selectedInnovation,
        }),
      });

      if (res.ok) {
        const proposal = await res.json();
        await handleUpdateProject({
          proposalContent: proposal,
        });
        setView("proposal");
      } else {
        alert("申报书生成失败，临床AI引擎繁忙，请重试。");
      }
    } catch (error) {
      console.error("Proposal generation errored out:", error);
      alert("AI 申报书生成超时，可尝试缩短选题后重试。");
    } finally {
      setIsGeneratingProposal(false);
    }
  };

  // 7. Transition triggering: Step 3 -> Step 4: Runs Expert review
  const handleGenerateReview = async () => {
    if (!activeProject) return;
    setIsGeneratingReview(true);

    try {
      const res = await fetch("/api/gemini/generate-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorInfo: activeProject.doctorInfo,
          fundConfig: activeProject.fundConfig,
          researchBaseInfo: activeProject.researchBaseInfo,
          selectedTitle: activeProject.selectedTitle,
          proposalContent: activeProject.proposalContent,
        }),
      });

      if (res.ok) {
        const review = await res.json();
        await handleUpdateProject({
          expertReview: review,
        });
        setView("review");
      } else {
        alert("专家盲审模块调用失败，请重试。");
      }
    } catch (error) {
      console.error("Expert review failed:", error);
      alert("AI 专家评审系统发生故障，请重新点击提审。");
    } finally {
      setIsGeneratingReview(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex font-sans text-slate-800 overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className={`bg-slate-50 border-r border-slate-200 flex flex-col flex-shrink-0 transition-all duration-300 ${isSidebarOpen ? "w-[260px]" : "w-[60px]"}`}>
        <div className="p-3 flex-1 overflow-y-auto">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-3 w-full border border-slate-300 rounded-md px-3 py-2 text-sm transition-all hover:bg-slate-100 mb-4 font-medium"
          >
            {isSidebarOpen ? <><Plus className="w-4 h-4" /> 新申报项目</> : <Plus className="w-4 h-4" />}
          </button>

          <nav className="space-y-1">
             <button
              onClick={() => setActiveTab("workspace")}
              className={`flex items-center gap-3 w-full rounded-md px-3 py-3 text-sm transition-all font-medium ${
                activeTab === "workspace" ? "bg-slate-200" : "hover:bg-slate-100"
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> {isSidebarOpen && "工作台"}
            </button>
            <button
              onClick={() => { setView("home"); setActiveTab("graph"); }}
              className={`flex items-center gap-3 w-full rounded-md px-3 py-3 text-sm transition-all font-medium ${
                activeTab === "graph" ? "bg-slate-200" : "hover:bg-slate-100"
              }`}
            >
              <Network className="w-4 h-4" /> {isSidebarOpen && "知识图谱"}
            </button>
             <button
              onClick={() => { setView("home"); setActiveTab("library"); }}
              className={`flex items-center gap-3 w-full rounded-md px-3 py-3 text-sm transition-all font-medium ${
                activeTab === "library" ? "bg-slate-200" : "hover:bg-slate-100"
              }`}
            >
              <BookOpen className="w-4 h-4" /> {isSidebarOpen && "申报文库"}
            </button>
             <button
              onClick={() => { setView("home"); setActiveTab("chat"); }}
              className={`flex items-center gap-3 w-full rounded-md px-3 py-3 text-sm transition-all font-medium ${
                activeTab === "chat" ? "bg-slate-200" : "hover:bg-slate-100"
              }`}
            >
              <MessageSquare className="w-4 h-4" /> {isSidebarOpen && "学术灵感舱"}
            </button>
          </nav>
        </div>
        {isSidebarOpen && (
             <div className="p-4 border-t border-slate-200">
                <button className="w-full bg-blue-600 text-white rounded-md py-2 text-sm font-medium hover:bg-blue-700">升级会员</button>
                <div className="mt-2 text-xs text-slate-500">账户: 医生A</div>
             </div>
        )}
      </aside>

      {/* RIGHT MAIN SPACE */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Minimalist Top Bar */}
        <div className="px-6 py-4 flex items-center justify-between text-sm text-slate-800 border-b border-slate-100">
          <h1 className="font-bold text-lg">ResearchPilot</h1>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            {saving ? "正在同步..." : "数据已同步"}
          </div>
        </div>

        {/* Workspace Main Window Canvas with Scroll Control */}
        <div className="flex-1 overflow-y-auto">
          <main className="max-w-4xl mx-auto pb-12 px-6 pt-6">
            
            {/* Standard Views Render Container */}
            {view === "home" && (
              <div className="animate-fade-in">
                {activeTab === "workspace" && (
                  <HomeView
                    projects={projects}
                    onCreateProject={handleCreateProject}
                    onSelectProject={(id) => {
                      setActiveProjectId(id);
                      const p = projects.find((proj) => proj.id === id);
                      if (p) {
                        if (p.expertReview) {
                          setView("review");
                        } else if (p.proposalContent) {
                          setView("proposal");
                        } else if (p.generatedTopics) {
                          setView("topics");
                        } else {
                          setView("form");
                        }
                      }
                    }}
                    onDeleteProject={handleDeleteProject}
                  />
                )}
                {activeTab === "graph" && <KnowledgeGraphView />}
                {activeTab === "library" && <SuccessLibraryView />}
                {activeTab === "procure" && <ProcurementView />}
                {activeTab === "chat" && <ChatSandboxView />}
              </div>
            )}

            {view === "form" && activeProject && (
              <FormView
                project={activeProject}
                onUpdateProject={handleUpdateProject}
                onBackToHome={() => {
                  setView("home");
                  setActiveTab("workspace");
                }}
                onNextStep={handleGenerateTopics}
                isGeneratingTopics={isGeneratingTopics}
              />
            )}

            {view === "topics" && activeProject && (
              <TopicSelectionView
                project={activeProject}
                onUpdateProject={handleUpdateProject}
                onBackToPrevious={() => setView("form")}
                onNextStep={handleGenerateProposal}
                isGeneratingProposal={isGeneratingProposal}
              />
            )}

            {view === "proposal" && activeProject && (
              <ProposalView
                project={activeProject}
                onUpdateProject={handleUpdateProject}
                onBackToPrevious={() => setView("topics")}
                onNextStep={handleGenerateReview}
                isGeneratingReview={isGeneratingReview}
              />
            )}

            {view === "review" && activeProject && (
              <ReviewView
                project={activeProject}
                onUpdateProject={handleUpdateProject}
                onBackToPrevious={() => setView("proposal")}
                onOptimize={() => {}} 
                isOptimizing={isOptimizing}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
