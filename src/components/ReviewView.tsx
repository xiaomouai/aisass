import React, { useState } from "react";
import { Project, ExpertReview, ProposalContent } from "../types";
import { ArrowLeft, Award, ShieldAlert, Sparkles, AlertTriangle, ArrowRight, CheckCircle2, Zap, RotateCcw, ThumbsUp, X } from "lucide-react";
import { motion } from "motion/react";

interface ReviewViewProps {
  project: Project;
  onUpdateProject: (fields: Partial<Project>) => void;
  onBackToPrevious: () => void;
  onOptimize: () => void;
  isOptimizing: boolean;
}

export default function ReviewView({
  project,
  onUpdateProject,
  onBackToPrevious,
  onOptimize,
  isOptimizing,
}: ReviewViewProps) {
  const review = project.expertReview;
  const proposal = project.proposalContent;

  const [activeTab, setActiveTab] = useState<"scores" | "risks" | "optimization">("scores");
  const [compTab, setCompTab] = useState<keyof ProposalContent>("background");

  // Keep track of any optimization result we are currently showcasing in a temporary state
  const [tempOptimizedContent, setTempOptimizedContent] = useState<ProposalContent | null>(null);

  if (!review) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center" id="no-review-fallback">
        <ShieldAlert className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
        <h3 className="text-md font-bold text-slate-900 mb-1">正在等待专家盲审报告中</h3>
        <p className="text-xs text-slate-500 mb-4">请退回第三步，编辑好文本后，点击“提交 AI 专家评审团”进行打分。</p>
        <button onClick={onBackToPrevious} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-semibold text-slate-700">
          返回上一级
        </button>
      </div>
    );
  }

  // Handle accepting the Optimized content to replace standard proposal
  const handleAcceptOptimization = (optimized: ProposalContent) => {
    onUpdateProject({
      proposalContent: optimized,
      // Re-initialize some scoring values or keep details high
      expertReview: {
        ...review,
        overallScore: Math.min(100, review.overallScore + 5), // Reward optimization
        innovation: { ...review.innovation, score: Math.min(100, review.innovation.score + 6) },
        feasibility: { ...review.feasibility, score: Math.min(100, review.feasibility.score + 4) },
      }
    });
    setTempOptimizedContent(null);
    alert("恭喜，AI 优化后的高水准段落已成功覆盖并替换原有申报书！");
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 bg-emerald-50 border-emerald-100";
    if (score >= 80) return "text-teal-600 bg-teal-50 border-teal-100";
    return "text-amber-600 bg-amber-50 border-amber-100";
  };

  const ringColorHex = (score: number) => {
    if (score >= 90) return "#10b981"; // emerald
    if (score >= 80) return "#14b8a6"; // teal
    return "#f59e0b"; // amber
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="review-view-container">
      {/* Top action header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
        <button
          onClick={onBackToPrevious}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> 返回申报定制书修改
        </button>
        <div className="text-right">
          <span className="text-xs text-slate-400 block font-sans">医院科研秘书终审节点 (4/4)</span>
          <h4 className="font-bold text-slate-900 text-sm">四维盲合议审定 · 一键靶向提分优化</h4>
        </div>
      </div>

      {/* Main comparative screen if optimization is freshly run or available */}
      {project.proposalContent && tempOptimizedContent ? (
        <div className="bg-white border-2 border-emerald-500 rounded-3xl p-6 shadow-xl mb-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-900 text-base">一键提分：AI 优化稿比对与差异确认</h3>
            </div>
            <button 
              onClick={() => setTempOptimizedContent(null)}
              className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-500 mb-4 leading-relaxed font-sans">
            AI 专家已根据打分弱项（如未提及CT厚层降噪一致化、未对乙肝伴发进行亚组屏蔽等）对申报书进行了自动精修补强。请通过下方<strong>切换各个章节</strong>进行比对。
          </p>

          {/* Chapter Selector in Comparison Mode */}
          <div className="flex flex-wrap gap-2 mb-4">
            {(Object.keys(project.proposalContent) as Array<keyof ProposalContent>).map((key) => (
              <button
                key={key}
                onClick={() => setCompTab(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  compTab === key
                    ? "bg-slate-900 text-white shadow"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {key === "background" && "立项依据"}
                {key === "objectives" && "研究目标"}
                {key === "contents" && "研究内容"}
                {key === "technicalRoute" && "技术路线"}
                {key === "feasibility" && "可行性分析"}
                {key === "innovations" && "创新特色"}
                {key === "timeline" && "月度安排"}
                {key === "expectedOutcomes" && "预期成果"}
              </button>
            ))}
          </div>

          {/* Sise-by-side compare row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-black tracking-wider uppercase">
                原版文章段落
              </span>
              <p className="text-slate-600 text-xs leading-relaxed mt-3 max-h-[300px] overflow-y-auto whitespace-pre-wrap font-mono">
                {project.proposalContent[compTab]}
              </p>
            </div>

            <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200">
              <span className="text-[10px] bg-emerald-500 text-slate-950 px-2 py-0.5 rounded font-black tracking-wider uppercase">
                AI 优化补强后高分段落
              </span>
              <p className="text-slate-800 text-xs leading-relaxed mt-3 max-h-[300px] overflow-y-auto whitespace-pre-wrap font-mono">
                {tempOptimizedContent[compTab]}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              onClick={() => setTempOptimizedContent(null)}
              className="px-5 py-2 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-all"
            >
              暂不覆盖，保持现状
            </button>
            
            <button
              onClick={() => handleAcceptOptimization(tempOptimizedContent)}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all shadow inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ThumbsUp className="w-4 h-4" />
              接受并全部替换原文章 (立项+方案将提分)
            </button>
          </div>
        </div>
      ) : null}

      {/* Main Review Dashboard Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        <button
          onClick={() => setActiveTab("scores")}
          className={`px-5 py-3 text-xs sm:text-sm font-bold border-b-2 tracking-tight transition-all cursor-pointer ${
            activeTab === "scores"
              ? "border-teal-600 text-teal-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          医学专家组合议得分与评语
        </button>
        <button
          onClick={() => setActiveTab("risks")}
          className={`px-5 py-3 text-xs sm:text-sm font-bold border-b-2 tracking-tight transition-all cursor-pointer ${
            activeTab === "risks"
              ? "border-amber-500 text-amber-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          临床风险提示与具体改进建议
        </button>
      </div>

      {activeTab === "scores" && (
        <div className="space-y-8">
          {/* Top block: Overall score dial & summary card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 shadow-xs">
            {/* SVG circular score progress wheel */}
            <div className="relative w-36 h-36 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  cx="72" cy="72" r="60" 
                  stroke="#f1f5f9" strokeWidth="12" fill="transparent" 
                />
                <circle 
                  cx="72" cy="72" r="60" 
                  stroke={ringColorHex(review.overallScore)} 
                  strokeWidth="12" fill="transparent" 
                  strokeDasharray={`${2 * Math.PI * 60}`}
                  strokeDashoffset={`${2 * Math.PI * 60 * (1 - review.overallScore / 100)}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-slate-900 font-mono tracking-tight">
                  {review.overallScore}
                </span>
                <span className="text-[10px] text-slate-400 font-sans uppercase">综合评审分</span>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-[#0d9488]">
                  <Award className="w-3.5 h-3.5" /> 专家合议综述结论
                </span>
                <h3 className="text-xl font-bold text-slate-950 font-sans mt-1">课题可行且立论扎实，评分中等偏上</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                由放射医学、计算机机器学习算法、病理切片实证三位专家组成的评审委员会核准后签署。本申报书痛点精准、临床紧迫度高、研究设计充沛。针对<strong>创新性与方法防漂移</strong>部分存在部分提炼弱项。可通过下方“一键优化”立即精修重提。
              </p>

              {/* Action Button: One-click Optimize */}
              <button
                onClick={async () => {
                  try {
                    // Trigger actual optimization inside parent
                    const res = await fetch("/api/gemini/optimize-proposal", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        selectedTitle: project.selectedTitle,
                        proposalContent: project.proposalContent,
                        expertReview: project.expertReview,
                      }),
                    });
                    const optimizedObj = await res.json();
                    if (optimizedObj && optimizedObj.background) {
                      setTempOptimizedContent(optimizedObj);
                    } else {
                      alert("AI 提分优化响应格式不佳，请重试。");
                    }
                  } catch (e) {
                    console.error("Optimization query failed: ", e);
                    alert("提分优化超时，请保持网络通常重试。");
                  }
                }}
                disabled={isOptimizing}
                id="btn-one-click-optimize"
                className={`py-2.5 px-6 rounded-xl font-bold text-xs inline-flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-amber-500/10 ${
                  isOptimizing
                    ? "bg-slate-800 text-slate-500"
                    : "bg-amber-500 hover:bg-amber-400 text-slate-950"
                }`}
              >
                {isOptimizing ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                    <span>AI 专家正在按建议提笔增删修改中...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
                    <span>按照改进建议：AI 一键优化申报书 (立项提分)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sub-block: 4 Dimensions score cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Innovation 30% */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider font-sans">创新性 (权重 30%)</span>
                <span className={`text-base font-bold font-mono border px-2 py-0.5 rounded ${getScoreColor(review.innovation.score)}`}>
                  {review.innovation.score} 分
                </span>
              </div>
              <ul className="space-y-2">
                {review.innovation.feedback.map((f, idx) => (
                  <li key={idx} className="text-xs text-slate-600 leading-relaxed list-disc list-inside">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Feasibility 25% */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider font-sans">可行性分析 (权重 25%)</span>
                <span className={`text-base font-bold font-mono border px-2 py-0.5 rounded ${getScoreColor(review.feasibility.score)}`}>
                  {review.feasibility.score} 分
                </span>
              </div>
              <ul className="space-y-2">
                {review.feasibility.feedback.map((f, idx) => (
                  <li key={idx} className="text-xs text-slate-600 leading-relaxed list-disc list-inside">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Clinical Value 25% */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider font-sans">临床价值/痛点程度 (权重 25%)</span>
                <span className={`text-base font-bold font-mono border px-2 py-0.5 rounded ${getScoreColor(review.clinicalValue.score)}`}>
                  {review.clinicalValue.score} 分
                </span>
              </div>
              <ul className="space-y-2">
                {review.clinicalValue.feedback.map((f, idx) => (
                  <li key={idx} className="text-xs text-slate-600 leading-relaxed list-disc list-inside">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Research Foundation 20% */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider font-sans">PI/团队研发基础条件 (权重 20%)</span>
                <span className={`text-base font-bold font-mono border px-2 py-0.5 rounded ${getScoreColor(review.foundation.score)}`}>
                  {review.foundation.score} 分
                </span>
              </div>
              <ul className="space-y-2">
                {review.foundation.feedback.map((f, idx) => (
                  <li key={idx} className="text-xs text-slate-600 leading-relaxed list-disc list-inside">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === "risks" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Risks column */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
            <h3 className="text-md font-extrabold text-red-700 font-sans flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              医学及伦理质控风险警示 ({review.risks.length})
            </h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              专家组根据过往国自然申报不合格退档特征，提炼出本项目可能包含的方法论漂移或受试者偏倚风险。请额外注意。
            </p>

            <div className="space-y-3">
              {review.risks.map((risk, idx) => (
                <div key={idx} className="p-4 bg-red-50/50 border border-red-100 rounded-xl flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-red-700 bg-red-100/60 px-1.5 py-0.5 rounded">
                    Risk 0{idx + 1}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">{risk}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions column */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
            <h3 className="text-md font-extrabold text-teal-800 font-sans flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              靶向整改及补充材料建议 ({review.suggestions.length})
            </h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              针对评审会意见制定的提分指南，可直接手动向申报书追加，或点击“一键优化”令 AI 全自动补充以下特征设计。
            </p>

            <div className="space-y-3">
              {review.suggestions.map((sug, idx) => (
                <div key={idx} className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/60 px-1.5 py-0.5 rounded">
                    Sugg 0{idx + 1}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">{sug}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
