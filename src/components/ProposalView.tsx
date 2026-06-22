import React, { useState, useEffect, useRef } from "react";
import { Project, ProposalContent } from "../types";
import { 
  ArrowLeft, 
  Download, 
  Sparkles, 
  FileText, 
  Edit, 
  CheckCircle, 
  ShieldCheck, 
  MessageSquare, 
  Send, 
  RefreshCw, 
  Plus, 
  Copy, 
  Check, 
  Sliders, 
  Cpu, 
  Layers, 
  BookOpen, 
  Code,
  Trash2,
  Trash
} from "lucide-react";
import ReferenceAssistant from "./ReferenceAssistant";

interface ProposalViewProps {
  project: Project;
  onUpdateProject: (fields: Partial<Project>) => void;
  onBackToPrevious: () => void;
  onNextStep: () => void;
  isGeneratingReview: boolean;
}

export default function ProposalView({
  project,
  onUpdateProject,
  onBackToPrevious,
  onNextStep,
  isGeneratingReview,
}: ProposalViewProps) {
  const proposal = project.proposalContent;

  const [activeTab, setActiveTab] = useState<keyof ProposalContent>("background");
  const [localProposal, setLocalProposal] = useState<ProposalContent>(
    proposal || {
      background: "",
      objectives: "",
      contents: "",
      technicalRoute: "",
      feasibility: "",
      innovations: "",
      timeline: "",
      expectedOutcomes: "",
    }
  );

  // ChatGPT-style Chat Co-pilot variables
  const [chatInput, setChatInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [selectedModel, setSelectedModel] = useState<"flash" | "pro-medical">("flash");
  const [messages, setMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Sync state if project changes
  useEffect(() => {
    if (proposal) {
      setLocalProposal(proposal);
    }
  }, [project.id, proposal]);

  // Sync initial welcome message or whenever we change the active chapter tab
  useEffect(() => {
    const chapterName = tabsConfig.find(t => t.key === activeTab)?.label.substring(3) || "";
    setMessages([
      {
        role: "model",
        text: `⚕️ **您好，我是本项目的国自然终审专家级 AI 写作助手**。
        
目前我们正在进行 **“${chapterName}”** 板块的在线协作。我可以根据本项目的研究背景为您：
1. **生成首版高精初稿** / **扩写国内外文献综述**
2. **引入前沿神经网络/图卷积等算法描述**
3. **润色学术语言** 使其符合青年科学基金或国自然评审规范。

👉 点击下方的任何一块**【快捷学术指令芯片】**可直接启动自动写作！您也可以在下方输入框中输入您的具体设想。`
      }
    ]);
  }, [activeTab]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleTextChange = (tab: keyof ProposalContent, val: string) => {
    const updated = { ...localProposal, [tab]: val };
    setLocalProposal(updated);
    onUpdateProject({ proposalContent: updated });
  };

  if (!proposal) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center" id="no-proposal-fallback">
        <Sparkles className="w-12 h-12 text-amber-500 mx-auto mb-4 animate-spin" />
        <h3 className="text-md font-bold text-slate-900 mb-1">未检测到申报书文档</h3>
        <p className="text-xs text-slate-500 mb-4">请退回第二步，选择选题后，点击“一键生成申报书”按钮。</p>
        <button onClick={onBackToPrevious} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-semibold text-slate-700">
          返回上二级
        </button>
      </div>
    );
  }

  // Pure Client-side Markdown-to-HTML parser helper for Word export
  const simpleMarkdownToHtml = (md: string): string => {
    if (!md) return "";
    let html = md;
    
    // Escape standard code and brackets
    html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Replace linebreaks
    html = html.split("\n\n").map(p => {
      // Headers
      if (p.startsWith("### ")) {
        return `<h3>${p.substring(4)}</h3>`;
      }
      if (p.startsWith("#### ")) {
        return `<h4>${p.substring(5)}</h4>`;
      }
      if (p.startsWith("## ")) {
        return `<h2>${p.substring(3)}</h2>`;
      }
      // Bullet lists
      if (p.startsWith("* ") || p.startsWith("- ")) {
        const items = p.split(/\n[\*\-]\s+/).map(item => `<li>${item.replace(/^[\*\-]\s+/, "")}</li>`).join("");
        return `<ul>${items}</ul>`;
      }
      // Numbered lists
      if (/^\d+\.\s+/.test(p)) {
        const items = p.split(/\n\d+\.\s+/).map(item => `<li>${item.replace(/^\d+\.\s+/, "")}</li>`).join("");
        return `<ol>${items}</ol>`;
      }
      
      return `<p>${p}</p>`;
    }).join("\n");

    // Replace bold text **
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    return html;
  };

  const downloadWordDoc = () => {
    const css = `
      body { font-family: 'SimSun', 'PMingLiU', Arial, sans-serif; line-height: 1.6; color: #232323; padding: 30px; }
      h1 { text-align: center; font-size: 22px; font-weight: bold; margin-bottom: 24px; color: #111827; }
      h2 { font-size: 16px; border-bottom: 2px solid #0d9488; padding-bottom: 6px; color: #0d9488; margin-top: 36px; font-weight: bold; }
      h3 { font-size: 13px; color: #1e293b; margin-top: 20px; font-weight: bold; }
      h4 { font-size: 12px; color: #334155; margin-top: 15px; font-weight: bold; }
      p { font-size: 12px; margin-bottom: 12px; text-indent: 24px; text-align: justify; }
      ul, ol { font-size: 12px; margin-bottom: 12px; padding-left: 24px; }
      li { margin-bottom: 6px; text-align: justify; }
      strong { font-weight: bold; }
    `;

    const htmlBody = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>院级科研基金项目申报书 - ${project.selectedTitle}</title>
        <style>${css}</style>
      </head>
      <body>
        <h1>${project.fundConfig.hospitalName}<br/>科研创新与专项基金项目申报书</h1>
        <div style="border: 1px solid #cbd5e1; padding: 15px; margin-bottom: 30px; background-color: #f8fafc; font-size: 12px;">
          <p style="text-indent: 0px; margin: 4px 0;"><strong>项目名称：</strong>${project.selectedTitle}</p>
          <p style="text-indent: 0px; margin: 4px 0;"><strong>申报专科：</strong>${project.doctorInfo.department}</p>
          <p style="text-indent: 0px; margin: 4px 0;"><strong>项目申报类别：</strong>${project.fundConfig.category}</p>
          <p style="text-indent: 0px; margin: 4px 0;"><strong>申报医师：</strong>${project.doctorInfo.name} (${project.doctorInfo.title} / ${project.doctorInfo.education})</p>
        </div>

        <h2>一、 立项依据与国内外研究现状</h2>
        <div>${simpleMarkdownToHtml(localProposal.background)}</div>

        <h2>二、 研究目标与解决的关键科学问题</h2>
        <div>${simpleMarkdownToHtml(localProposal.objectives)}</div>

        <h2>三、 研究内容、研究方案及其可行性</h2>
        <div>${simpleMarkdownToHtml(localProposal.contents)}</div>

        <h2>四、 具体技术路线描述</h2>
        <div>${simpleMarkdownToHtml(localProposal.technicalRoute)}</div>

        <h2>五、 可行性分析（包含数据及团队质控）</h2>
        <div>${simpleMarkdownToHtml(localProposal.feasibility)}</div>

        <h2>六、 本项目特色与创新之处</h2>
        <div>${simpleMarkdownToHtml(localProposal.innovations)}</div>

        <h2>七、 年度研究计划与进度安排</h2>
        <div>${simpleMarkdownToHtml(localProposal.timeline)}</div>

        <h2>八、 预期研究成果（含SCI发文指标）</h2>
        <div>${simpleMarkdownToHtml(localProposal.expectedOutcomes)}</div>

        ${project.references && project.references.length > 0 ? `
          <h2>九、 项目支撑文献清单 (AI 参考文献助手同步成果)</h2>
          <ol style="font-size: 11px; padding-left: 20px;">
            ${project.references.map(ref => `
              <li style="margin-bottom: 8px;">
                <strong>[${ref.pubmedIdOrDoi}]</strong> ${ref.citation}
                <br/>
                <span style="color: #64748b; font-style: italic; font-size: 10px;">引支撑句: "${ref.suggestedSentences[0] || ""}"</span>
              </li>
            `).join("")}
          </ol>
        ` : ""}
      </body>
      </html>
    `;

    const blob = new Blob([htmlBody], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `[ResearchPilot]_${project.selectedTitle || "科研基金"}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tabsConfig: { key: keyof ProposalContent; label: string; icon: string; desc: string }[] = [
    { key: "background", label: "1. 立项依据与现状", icon: "📑", desc: "综述临床发展趋势与立论科学假说" },
    { key: "objectives", label: "2. 目标与科学问题", icon: "🎯", desc: "提炼核心破解难点与定性定量指标" },
    { key: "contents", label: "3. 研究内容方案", icon: "🧬", desc: "细化入组清洗、算法构建以及实锤设计" },
    { key: "technicalRoute", label: "4. 具体技术路线", icon: "🛣️", desc: "叙述各期相数据配准校验的数据流路线" },
    { key: "feasibility", label: "5. 全面可行性分析", icon: "📊", desc: "论据支撑：从伦理审批到算力及算法积累" },
    { key: "innovations", label: "6. 特色与创新之处", icon: "💡", desc: "点明时空解耦或多尺度的独家首创特质" },
    { key: "timeline", label: "7. 月度进度安排", icon: "📅", desc: "罗列研究启动、模型收敛及前瞻临床周期" },
    { key: "expectedOutcomes", label: "8. 预期研究成果", icon: "🏆", desc: "明确高分SCI发布、国开发明专利及指南" },
  ];

  // AI Chat Auto-Generation handler
  const handleChatGenerate = async (customMessage?: string) => {
    const textToSend = customMessage || chatInput;
    if (!textToSend.trim() || isSending) return;

    if (!customMessage) {
      setChatInput("");
    }

    const updatedMessages = [...messages, { role: "user" as const, text: textToSend }];
    setMessages(updatedMessages);
    setIsSending(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: updatedMessages.slice(-6), // Send last few iterations for coherence
          activeSection: activeTab,
          activeSectionLabel: tabsConfig.find(t => t.key === activeTab)?.label || "",
          activeSectionText: localProposal[activeTab],
          projectContext: {
            selectedTitle: project.selectedTitle,
            diseaseName: project.researchBaseInfo?.diseaseName || "",
            clinicalProblem: project.researchBaseInfo?.clinicalProblem || "",
            selectedScientificProblem: project.selectedScientificProblem || "",
            selectedInnovation: project.selectedInnovation || "",
          }
        }),
      });

      if (!response.ok) {
        throw new Error("模型反馈接口失效，请务必核实后台服务器进程状态。");
      }

      const data = await response.json();
      setMessages([...updatedMessages, { role: "model" as const, text: data.reply || "模型未给出具体的实质回答。" }]);
    } catch (err: any) {
      console.error(err);
      setMessages([...updatedMessages, { role: "model" as const, text: `❌ 交互发生了错误：${err.message || "请求服务器发生抖动，请刷新重试。"}` }]);
    } finally {
      setIsSending(false);
    }
  };

  // Extract clean writing content block from chat replies
  const extractWritingBlock = (text: string): string => {
    // Escape markdown triple backtick if the model provides codeblocks
    const r = /```(?:markdown)?([\s\S]*?)```/i;
    const match = text.match(r);
    if (match && match[1]) {
      return match[1].trim();
    }
    return text.replace(/⚕️|✨|👉|🎨|📊|🩺|🧬|🚨/g, "").trim();
  };

  // One-click overwrite current section content
  const handleOverwriteSection = (text: string) => {
    const cleaned = extractWritingBlock(text);
    handleTextChange(activeTab, cleaned);
  };

  // One-click append to current section content
  const handleAppendToSection = (text: string) => {
    const cleaned = extractWritingBlock(text);
    const origin = localProposal[activeTab] || "";
    const delimiter = origin ? "\n\n" : "";
    handleTextChange(activeTab, origin + delimiter + cleaned);
  };

  // Predefined SaaS AI Prompts specific to current active page
  const PRESET_QUICK_PROMPTS = [
    {
      label: "🧬 补充高分综述",
      prompt: "请针对本项目，围绕当前章节，撰写一段具有顶尖前沿临床和学术高度、融合国际顶尖医学综述的精美学术内容，并在文内引入适量的理学/病理学支撑。",
    },
    {
      label: "⚡ 二创算法描述",
      prompt: "请用极其硬核、严谨、符合高维生信和人工智能图像分析的语言，撰写一段关于三维图像多尺度自注意力或期相解耦合处理机制的技术实现，融入当前章节中。",
    },
    {
      label: "📊 增补数据质控",
      prompt: "请针对本项目的500例连续临床队列，扩写有关入组标准、层厚去校准伪影、像素级刚性仿射配准对齐，以及HE病理金标联合盲审的细节严密质量控制标准描述。",
    },
    {
      label: "🏆 润色学术句式",
      prompt: "请仔细评阅我在本章节中书写的正文（如果有），进行二次润色纠错，纠正过于直白、散乱的口语化，提高其用词考究度，使其带有‘国自然优青重点基金评审’的严谨口音。",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6" id="proposal-view-container">
      
      {/* SaaS Status & Top Floating Tool bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToPrevious}
            className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors font-bold text-xs cursor-pointer bg-white px-3 py-1.5 border border-slate-250 rounded-xl hover:shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 返回选题重构
          </button>
          
          <div className="h-6 w-px bg-slate-200" />
          
          <button
            onClick={downloadWordDoc}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 hover:shadow-md hover:shadow-emerald-600/10 active:bg-emerald-700 text-white rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-all border border-emerald-600"
          >
            <Download className="w-4 h-4 text-emerald-100" />
            一键下载 Word 申报初稿
          </button>
        </div>

        <div className="text-right flex items-center gap-3">
          <span className="text-[10px] sm:text-xs text-slate-400 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-lg block font-mono">
            申报书总字数：
            <strong className="text-teal-700 font-extrabold font-mono ml-0.5">
              {Object.values(localProposal).reduce((a: number, b) => a + ((b as string)?.length || 0), 0)}
            </strong>{" "}
            字
          </span>
          <span className="text-xs font-extrabold text-slate-700 bg-teal-50 px-3 py-1 border border-teal-100 rounded-lg">
            (Step 3/4) 在线修订工作台
          </span>
        </div>
      </div>

      {/* ChatGPT Layout: Guide Sidebar (Left) + Paper Editor (Center) + AI Chat SaaS Sidebar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: CHAPTER SELECTOR TABS (Minimalist dark SaaS sidebar style) */}
        <div className="lg:col-span-3 bg-slate-900 text-slate-100 rounded-3xl p-4 shadow-xl border border-slate-850 space-y-4">
          <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="p-1 px-1.5 bg-teal-900 border border-teal-700 text-teal-400 text-[10px] font-mono font-bold rounded">DOC</span>
              <span className="text-xs font-extrabold tracking-wide uppercase text-slate-300 font-sans">
                申报书 8 大目录
              </span>
            </div>
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
          </div>

          <div className="space-y-1.5 max-h-[480px] overflow-y-auto scrollbar-none">
            {tabsConfig.map((t) => {
              const isActive = activeTab === t.key;
              const textContent = localProposal[t.key] || "";
              const wordCount = textContent.length;

              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`w-full py-3.5 px-3 flex flex-col justify-start text-left rounded-2xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-teal-600 text-white font-extrabold shadow-md shadow-teal-700/20"
                      : "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="text-xs flex items-center gap-2 truncate">
                      <span className="scale-110">{t.icon}</span>
                      <span className="truncate">{t.label}</span>
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded ${
                      isActive ? "bg-teal-500 text-teal-100" : "bg-slate-800 text-slate-400"
                    }`}>
                      {wordCount}字
                    </span>
                  </div>
                  <span className={`text-[10px] ${isActive ? "text-teal-100" : "text-slate-500"} truncate pl-6 block font-sans`}>
                    {t.desc}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-3 bg-slate-850 border border-slate-800 rounded-2xl text-[10px] text-slate-400 leading-normal font-sans">
            <span className="font-bold text-teal-400 block mb-0.5">💡 ChatGPT 双击直接编辑</span>
            本编辑器完美支持人工的双向编辑暂存。任何在纸笔上的打字都将立即同步底座数据库，您可以把右侧 AI 聊出的任何大段文字一键导入。
          </div>
        </div>

        {/* CENTER COLUMN: INTUITIVE WORD PAPER CANVAS */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-250 rounded-3xl p-5 sm:p-7 shadow-lg flex flex-col min-h-[620px] relative overflow-hidden" id="word-paper-canvas">
            {/* Paper Header / watermark */}
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="p-1 px-1.5 bg-teal-50 text-teal-800 text-[10px] rounded font-bold">
                  CHAPTER {tabsConfig.indexOf(tabsConfig.find(t => t.key === activeTab)!) + 1}
                </span>
                <h3 className="font-bold text-slate-900 font-sans text-sm">
                  {tabsConfig.find((t) => t.key === activeTab)?.label}
                </h3>
              </div>
              <span className="text-[10px] text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                <Edit className="w-3.5 h-3.5" /> 支持双向实时在线编辑
              </span>
            </div>

            {/* Microsoft Word standard canvas mock */}
            <div className="relative flex-1 flex flex-col">
              <div className="absolute top-2.5 right-3 text-[10px] text-slate-350 select-none font-mono tracking-widest pointer-events-none uppercase">
                Xijing Medical Academy Draft 紙
              </div>
              
              <textarea
                value={localProposal[activeTab]}
                onChange={(e) => handleTextChange(activeTab, e.target.value)}
                placeholder="请输入相关的医学科学论述，也可以直接利用右侧的 ChatGPT-style 聊天面板由 AI 代为你高密集填充生成..."
                className="w-full flex-1 p-5 bg-slate-50/40 border border-slate-200/80 hover:border-slate-300 rounded-2xl text-slate-800 text-xs sm:text-sm leading-relaxed focus:bg-white focus:border-teal-500 outline-none select-text resize-none font-mono min-h-[480px] shadow-inner"
                style={{ fontFamily: "Menlo, Monaco, Consolas, 'Courier New', 'SimSun', monospace" }}
              />
            </div>

            {/* Next step workflow action */}
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-3">
              <span className="text-[10px] text-slate-400 font-sans flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                当前板块字数：<strong className="text-slate-800 font-mono">{localProposal[activeTab]?.length || 0}</strong> 字
              </span>

              <button
                onClick={onNextStep}
                disabled={isGeneratingReview}
                className="px-5 py-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-extrabold rounded-xl transition-all shadow-md shadow-teal-700/10 cursor-pointer inline-flex items-center gap-2 text-xs sm:text-xs"
              >
                {isGeneratingReview ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>合议评审中...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300 animate-pulse" />
                    <span>提交 AI 专家评审组合议评分</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Reference Module is kept safe right underneath the core editor */}
          <ReferenceAssistant
            project={project}
            activeTab={activeTab}
            localProposal={localProposal}
            onUpdateProposalText={handleTextChange}
            onUpdateProjectReferences={(updatedReferences) => {
              onUpdateProject({ references: updatedReferences });
            }}
          />
        </div>

        {/* RIGHT COLUMN: GORGEOUS PERSISTENT CHATGPT CHAT TERMINAL (AI SAAS SPEC) */}
        <div className="lg:col-span-4 bg-white border border-slate-250 rounded-3xl overflow-hidden shadow-xl flex flex-col h-[700px]">
          
          {/* ChatGPT Term Header (SaaS Specs) */}
          <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <div>
                <h4 className="text-xs font-extrabold font-sans flex items-center gap-1 text-slate-200">
                  国自然评审导师 Co-pilot <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h4>
                <p className="text-[9px] text-slate-400 font-mono">⚡ GPT-Medical-Flash-3.5 Active</p>
              </div>
            </div>

            {/* Model Selector dropdown mimicking standard SaaS toggles */}
            <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 scale-95">
              <button 
                type="button"
                onClick={() => setSelectedModel("flash")}
                className={`px-1.5 py-0.5 rounded text-[8.5px] font-extrabold transition-all cursor-pointer ${
                  selectedModel === "flash" ? "bg-teal-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Flash极速
              </button>
              <button 
                type="button"
                onClick={() => setSelectedModel("pro-medical")}
                className={`px-1.5 py-0.5 rounded text-[8.5px] font-extrabold transition-all cursor-pointer ${
                  selectedModel === "pro-medical" ? "bg-teal-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Pro医学版
              </button>
            </div>
          </div>

          {/* Preset Prompts Chips Quick Bar (Collapsible / highly responsive Grid) */}
          <div className="bg-slate-50 border-b border-slate-200 p-3">
            <div className="flex items-center gap-1 text-[9px] font-bold text-slate-500 mb-2 uppercase font-mono">
              <Sliders className="w-3 h-3 text-teal-600" />
              快捷基金提词芯片：
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {PRESET_QUICK_PROMPTS.map((qp, index) => (
                <button
                  key={index}
                  type="button"
                  disabled={isSending}
                  onClick={() => handleChatGenerate(qp.prompt)}
                  className="px-2 py-1.5 bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-800 text-[10px] font-medium border border-slate-200/80 hover:border-teal-300 rounded-xl transition-all cursor-pointer truncate text-left shadow-2xs group flex items-center justify-between"
                  title={qp.prompt}
                >
                  <span className="truncate">{qp.label}</span>
                  <Plus className="w-2.5 h-2.5 text-slate-400 group-hover:text-teal-600 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Interactive chat message list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40 scrollbar-none">
            {messages.map((m, idx) => {
              const isUser = m.role === "user";
              return (
                <div 
                  key={idx} 
                  className={`flex gap-2 w-full max-w-[90%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  {/* Chat Avatar */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                    isUser ? "bg-slate-700 text-white" : "bg-teal-600 text-teal-50 shadow-sm"
                  }`}>
                    {isUser ? "医" : "评"}
                  </div>

                  {/* Chat Bubble card */}
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-[9px] font-bold font-mono text-slate-400 mt-0.5">
                      {isUser ? "临床医师 (我)" : "国自然评审AI专家组"}
                    </p>
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed border shadow-3xs ${
                      isUser 
                        ? "bg-slate-800 text-slate-100 border-slate-700" 
                        : "bg-white text-slate-850 border-slate-200/80"
                    }`}>
                      <p className="whitespace-pre-wrap font-sans break-words font-medium">{m.text}</p>
                      
                      {/* One click action tools (Rendered only on AI model response bubbles) */}
                      {!isUser && idx > 0 && (
                        <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[9px] text-teal-700 font-bold bg-teal-50 px-1.5 py-0.2 rounded font-sans uppercase">
                            成果就位
                          </span>
                          
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(extractWritingBlock(m.text));
                                alert("学术段落文本已成功抄入剪贴板！");
                              }}
                              className="px-2 py-0.5 border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors text-[9px] font-bold rounded cursor-pointer inline-flex items-center gap-0.5"
                            >
                              <Copy className="w-2.5 h-2.5" /> 复制
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOverwriteSection(m.text)}
                              className="px-2 py-0.5 bg-teal-600 text-white hover:bg-teal-700 transition-colors text-[9px] font-bold rounded cursor-pointer inline-flex items-center gap-0.5 shadow-3xs"
                            >
                              <Check className="w-2.5 h-2.5" /> ✨ 替换到本章
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAppendToSection(m.text)}
                              className="px-2 py-0.5 bg-slate-800 text-slate-100 hover:bg-slate-900 border border-slate-700 transition-colors text-[9px] font-bold rounded cursor-pointer inline-flex items-center gap-0.5"
                            >
                              <Plus className="w-2.5 h-2.5" /> 追加入末
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Sending Loading Animation skeleton */}
            {isSending && (
              <div className="flex gap-2 w-full max-w-[85%] mr-auto animate-pulse">
                <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-[10px] font-bold flex-shrink-0">
                  评
                </div>
                <div className="space-y-1.5 flex-1">
                  <p className="text-[9px] font-bold font-mono text-slate-400">评审组AI正在执笔...</p>
                  <div className="p-3 bg-white border border-teal-100 rounded-2xl flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 text-teal-600 animate-spin" />
                    <span className="text-xs text-slate-500 font-medium">根据课题时空解耦及呼吸滤波特性起草论文中...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Floating Warning */}
          {localProposal[activeTab]?.length < 50 && (
            <div className="px-4 py-1.5 bg-amber-50 border-t border-b border-amber-100 text-[9.5px] text-amber-700 leading-normal flex items-center gap-1 shadow-3xs">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              检测到当前正文极其薄弱。建议利用上方的<b>“🧬 补充高分综述”</b>一键填实核心论述。
            </div>
          )}

          {/* Chat text box input area */}
          <div className="p-3 bg-slate-50 border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleChatGenerate();
              }}
              className="flex gap-2 bg-white p-1 rounded-2xl border border-slate-250/80 focus-within:border-teal-500 shadow-sm"
            >
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="在此键入学术写作指令（如：‘补写时序解耦合算法中防止损失震荡的数学推理’）..."
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleChatGenerate();
                  }
                }}
                className="w-full pl-2 pr-1 py-1.5 focus:outline-none text-xs text-slate-800 placeholder-slate-420 resize-none h-11 leading-normal font-sans"
              />
              <button
                type="submit"
                disabled={isSending || !chatInput.trim()}
                className="w-10 h-10 self-center bg-teal-600 disabled:bg-slate-200 hover:bg-teal-700 disabled:text-slate-400 text-white rounded-xl transition-all flex items-center justify-center cursor-pointer shadow"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-1.5 text-[8.5px] text-slate-400 text-center uppercase tracking-wider font-mono">
              ⌨️ Press Enter to send | Supported by Antigravity Medical LLM
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
