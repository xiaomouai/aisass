import React, { useState } from "react";
import { Project, ReferenceItem, ProposalContent } from "../types";
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  FileText, 
  Plus, 
  Copy, 
  Check, 
  Trash2, 
  AlertCircle, 
  Hash, 
  FileSpreadsheet, 
  Compass, 
  ArrowRight,
  BookmarkCheck
} from "lucide-react";

interface ReferenceAssistantProps {
  project: Project;
  activeTab: keyof ProposalContent;
  localProposal: ProposalContent;
  onUpdateProposalText: (tab: keyof ProposalContent, newText: string) => void;
  onUpdateProjectReferences: (references: ReferenceItem[]) => void;
}

export default function ReferenceAssistant({
  project,
  activeTab,
  localProposal,
  onUpdateProposalText,
  onUpdateProjectReferences,
}: ReferenceAssistantProps) {
  const [pubmedOrDoi, setPubmedOrDoi] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);
  
  // Ref input display state or generated result state
  const [generatedRef, setGeneratedRef] = useState<{
    citation: string;
    suggestedSentences: string[];
  } | null>(null);

  // Clipboard copy feedback states
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedCitation, setCopiedCitation] = useState(false);

  // Trigger server-side fetch & customized generation
  const handleFetchReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubmedOrDoi.trim()) return;

    setIsGenerating(true);
    setErrorMsg("");
    setGeneratedRef(null);
    setSavedSuccess(false);

    try {
      const response = await fetch("/api/gemini/generate-reference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pubmedIdOrDoi: pubmedOrDoi.trim(),
          selectedTitle: project.selectedTitle,
          diseaseName: project.researchBaseInfo?.diseaseName || "",
          clinicalProblem: project.researchBaseInfo?.clinicalProblem || "",
          scientificProblem: project.selectedScientificProblem || "",
        }),
      });

      if (!response.ok) {
        throw new Error("模型提取失败，请检查网络并重试。");
      }

      const data = await response.json();
      if (!data.citation) {
        throw new Error("文献提取格式发生异常。");
      }

      setGeneratedRef({
        citation: data.citation,
        suggestedSentences: data.suggestedSentences || [],
      });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "请求服务器出错，请稍后重试。");
    } finally {
      setIsGenerating(false);
    }
  };

  // Helper code to handle copy
  const handleCopyText = (text: string, index: number | "citation") => {
    navigator.clipboard.writeText(text);
    if (index === "citation") {
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2000);
    } else {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  // Append citation and suggested sentence to the active proposal editor tab
  const handleInsertIntoProposal = (sentence: string) => {
    if (!generatedRef) return;
    
    // Create reference details to insert
    const textToInsert = `\n\n> **[参考文献引入]** ${sentence}\n> **文献著录:** ${generatedRef.citation}\n`;
    
    const existingText = localProposal[activeTab] || "";
    const newText = existingText + textToInsert;
    
    // Update local state in parent and pass it down
    onUpdateProposalText(activeTab, newText);

    // Also automatically register it to synchronized bibliography roster
    handleRegisterReferenceToProject(sentence);
  };

  // Register reference details into the project.references array for durable cloud syncing
  const handleRegisterReferenceToProject = (sentence: string) => {
    if (!generatedRef) return;

    const newRef: ReferenceItem = {
      id: "ref-" + Math.random().toString(36).substring(2, 9),
      pubmedIdOrDoi: pubmedOrDoi.trim(),
      citation: generatedRef.citation,
      suggestedSentences: [sentence],
      insertedTab: activeTab,
      addedAt: new Date().toISOString(),
    };

    const currentRefs = project.references || [];
    
    // Prevent duplicate entries for same PMID/DOI with same citation details
    const isDuplicate = currentRefs.some(
      r => r.pubmedIdOrDoi.toLowerCase() === newRef.pubmedIdOrDoi.toLowerCase()
    );

    let updatedRefs = [...currentRefs];
    if (!isDuplicate) {
      updatedRefs.push(newRef);
    } else {
      // Just merge sentences if it is already there
      updatedRefs = currentRefs.map(r => {
        if (r.pubmedIdOrDoi.toLowerCase() === newRef.pubmedIdOrDoi.toLowerCase()) {
          const uniqueSentences = Array.from(new Set([...r.suggestedSentences, sentence]));
          return { ...r, suggestedSentences: uniqueSentences, insertedTab: activeTab };
        }
        return r;
      });
    }

    onUpdateProjectReferences(updatedRefs);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // Delete reference from database config list
  const handleDeleteReference = (idToDelete: string) => {
    const currentRefs = project.references || [];
    const filtered = currentRefs.filter(r => r.id !== idToDelete);
    onUpdateProjectReferences(filtered);
  };

  // Preset PubMed / DOI shortcuts to make test easy and playful for users!
  const PRESET_REFERENCES = [
    { label: "Radiology MVI (PMID: 34705030)", val: "34705030" },
    { label: "Nature HCC (DOI: 10.1038/s41572-020-00240-3)", val: "10.1038/s41572-020-00240-3" },
    { label: "Diabetes Nephropathy (PMID: 28734005)", val: "28734005" },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-5" id="reference-assistant-card">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600 animate-pulse" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">
              AI 参考文献助手 (Reference Assistant)
            </h4>
            <p className="text-[10px] text-slate-400">
              根据研究课题对 PubMed PMID 或 DOI 智能解算，自补充匹配度99%的学术句式
            </p>
          </div>
        </div>
      </div>

      {/* Preset Suggestions Bar */}
      <div className="space-y-1.5">
        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">快捷预设测试用例:</span>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_REFERENCES.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPubmedOrDoi(preset.val)}
              className="px-2.5 py-1 bg-slate-50 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300 border border-slate-200 text-[10px] text-slate-600 rounded transition-colors cursor-pointer font-mono"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Form */}
      <form onSubmit={handleFetchReference} className="flex gap-2">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="输入 PubMed ID (例: 33446665) 或 DOI (例: 10.1002/hep.29415)..."
            value={pubmedOrDoi}
            onChange={(e) => setPubmedOrDoi(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={isGenerating || !pubmedOrDoi.trim()}
          className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>解算中...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>补充支撑文献</span>
            </>
          )}
        </button>
      </form>

      {/* Error Feedback */}
      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-700 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-red-650 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Output Results display */}
      {generatedRef && (
        <div className="border border-teal-100 bg-teal-50/20 rounded-2xl p-4.5 space-y-4 animate-fade-in">
          {/* Output 1: Formatted Citation */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] text-slate-500">
              <span className="font-bold uppercase tracking-wider text-teal-800">标准文献著录 (Citation)</span>
              <button
                type="button"
                onClick={() => handleCopyText(generatedRef.citation, "citation")}
                className="text-teal-600 hover:text-teal-800 flex items-center gap-1 cursor-pointer font-bold"
              >
                {copiedCitation ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-600">已复制首尾!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>复制著录</span>
                  </>
                )}
              </button>
            </div>
            
            <p className="bg-white p-3 border border-slate-100 text-xs text-slate-700 rounded-xl font-mono leading-relaxed shadow-3xs">
              {generatedRef.citation}
            </p>
          </div>

          {/* Output 2: Match-tailored Cite Sentences */}
          <div className="space-y-2.5">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-teal-850 block">AI 支撑课题定制句式 (二创注入句式)</span>
            <div className="space-y-2">
              {generatedRef.suggestedSentences.map((sentence, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-xl p-3.5 space-y-2.5 shadow-3xs relative overflow-hidden group">
                  <div className="flex justify-between items-center">
                    <span className="inline-flex items-center text-[9px] font-mono font-bold bg-teal-100/60 text-teal-800 px-1.5 py-0.5 rounded">
                      推荐句式 #{idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyText(sentence, idx)}
                        className="text-slate-500 hover:text-teal-600 transition-colors p-1 rounded"
                        title="复制句式"
                      >
                        {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertIntoProposal(sentence)}
                        className="text-[10px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 hover:text-teal-900 border border-teal-200/50 px-2 py-0.5 rounded flex items-center gap-0.5 transition-colors cursor-pointer"
                        title="插入当前在线编辑器"
                      >
                        <Plus className="w-3 h-3" />
                        <span>插入当前章节</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                    "{sentence}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {savedSuccess && (
            <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-center text-[10px] text-emerald-800 font-semibold flex items-center justify-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
              <span>文献句式成功追加，并云同步更新至底座项目参数库！</span>
            </div>
          )}
        </div>
      )}

      {/* Synchronized References List Roster of Current Project */}
      {project.references && project.references.length > 0 && (
        <div className="space-y-2.5 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-400 font-bold uppercase tracking-wider block">项目内置撑柱文献册 ({project.references.length})</span>
            <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50/80 px-1.5 rounded-full">✓ 永久云同步</span>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-none pr-1">
            {project.references.map((ref) => (
              <div 
                key={ref.id} 
                className="group/item flex items-start justify-between gap-3 p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/50 transition-all text-xs"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-teal-800 bg-teal-50 px-1.5 py-0.2 rounded font-bold uppercase">
                      ID: {ref.pubmedIdOrDoi}
                    </span>
                    {ref.insertedTab && (
                      <span className="text-[9px] text-slate-400 bg-slate-200/60 px-1.5 py-0.2 rounded font-sans">
                        已引入: {
                          ref.insertedTab === "background" ? "立项依据" :
                          ref.insertedTab === "objectives" ? "研究目标" :
                          ref.insertedTab === "contents" ? "研究内容" :
                          ref.insertedTab === "technicalRoute" ? "技术路线" :
                          ref.insertedTab === "feasibility" ? "可行性分析" :
                          ref.insertedTab === "innovations" ? "特色创新" :
                          ref.insertedTab === "timeline" ? "月度计划" : "预期成果"
                        }
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-slate-700 leading-normal truncate-2-lines">
                    {ref.citation}
                  </p>
                  {ref.suggestedSentences?.[0] && (
                    <p className="text-[10px] text-slate-400 font-sans italic truncate">
                      "{ref.suggestedSentences[0]}"
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteReference(ref.id)}
                  className="text-slate-400 hover:text-red-650 transition-colors cursor-pointer p-1 rounded opacity-0 group-hover/item:opacity-100 self-center"
                  title="删除此文献"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
