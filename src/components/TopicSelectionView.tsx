import React, { useState, useEffect } from "react";
import { Project, GeneratedTopics } from "../types";
import { ArrowLeft, Check, Edit3, Award, Sparkles, BookOpen, AlertCircle, FileText, Zap } from "lucide-react";

interface TopicSelectionViewProps {
  project: Project;
  onUpdateProject: (fields: Partial<Project>) => void;
  onBackToPrevious: () => void;
  onNextStep: () => void;
  isGeneratingProposal: boolean;
}

export default function TopicSelectionView({
  project,
  onUpdateProject,
  onBackToPrevious,
  onNextStep,
  isGeneratingProposal,
}: TopicSelectionViewProps) {
  const topics = project.generatedTopics;

  // Use the first items as defaults if not already chosen
  const [selectedTitle, setSelectedTitle] = useState(
    project.selectedTitle || (topics?.titles?.[0] || "")
  );
  const [selectedProblem, setSelectedProblem] = useState(
    project.selectedScientificProblem || (topics?.scientificProblems?.[0] || "")
  );
  const [selectedInnovation, setSelectedInnovation] = useState(
    project.selectedInnovation || (topics?.innovations?.[0] || "")
  );

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingProblem, setIsEditingProblem] = useState(false);
  const [isEditingInnovation, setIsEditingInnovation] = useState(false);

  // Auto-sync local state with updates
  useEffect(() => {
    onUpdateProject({
      selectedTitle,
      selectedScientificProblem: selectedProblem,
      selectedInnovation,
    });
  }, [selectedTitle, selectedProblem, selectedInnovation]);

  if (!topics) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center" id="no-topics-fallback">
        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
        <h3 className="text-md font-bold text-slate-900 mb-1">正在等待AI选题生成中</h3>
        <p className="text-xs text-slate-500 mb-4">请于上一个表单完整填写至少疾病简称与临床瓶颈痛点。</p>
        <button onClick={onBackToPrevious} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-semibold text-slate-700">
          返回第一步
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="topic-selection-container">
      {/* Action header bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
        <button
          onClick={onBackToPrevious}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> 返回基本要素修改
        </button>
        <div className="text-right">
          <span className="text-xs text-slate-400 block font-sans">基金申报书选题策划节点 (2/4)</span>
          <h4 className="font-bold text-slate-900 text-sm">选择核心课题题目与创新点描述</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Choices Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sub-step 1: Research Titles Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h3 className="text-md font-extrabold text-slate-900 font-sans mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              1. 推荐高级项目申报题目 (5 款)
            </h3>
            <p className="text-xs text-slate-500 font-sans mb-4">
              推荐题目深度契合国家自然科学基金医学学部字眼要求，您可点击任一款快速激活，或点击右侧铅笔手动微调。
            </p>

            <div className="space-y-3">
              {topics.titles.map((title, idx) => {
                const isSelected = selectedTitle === title;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedTitle(title);
                      setIsEditingTitle(false);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? "bg-teal-50 border-teal-500 text-teal-950 font-medium"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${isSelected ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-400"}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs sm:text-sm leading-relaxed">{title}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sub-step 2: Scientific Problems Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h3 className="text-md font-extrabold text-slate-900 font-sans mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              2. 拟解决的核心科学问题/痛点契合
            </h3>
            <p className="text-xs text-slate-500 font-sans mb-4">
              立项依据的核心通常是建立在解决具体的一至两个共性难关上。点击选择：
            </p>

            <div className="space-y-3">
              {topics.scientificProblems.map((prob, idx) => {
                const isSelected = selectedProblem === prob;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedProblem(prob);
                      setIsEditingProblem(false);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50/70 border-blue-500 text-blue-950 font-medium"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${isSelected ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-400"}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs leading-relaxed">{prob}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sub-step 3: Innovations Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h3 className="text-md font-extrabold text-slate-900 font-sans mb-1 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              3. 本技术最突出的一大特色及创新提炼
            </h3>
            <p className="text-xs text-slate-500 font-sans mb-4">
              审稿人首要关注本案的“底牌创新性”（加权值达 30%）。选择最想深入描绘的学术突破：
            </p>

            <div className="space-y-3">
              {topics.innovations.map((inn, idx) => {
                const isSelected = selectedInnovation === inn;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedInnovation(inn);
                      setIsEditingInnovation(false);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-50/60 border-amber-500 text-amber-950 font-medium"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${isSelected ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-400"}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs leading-relaxed">{inn}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Custom Adjustment Workbench & Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 shadow-lg space-y-5 sticky top-20">
            <div>
              <span className="text-[10px] bg-teal-500/20 text-teal-400 px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                当前勾选选题配置案
              </span>
              <h4 className="text-sm font-bold text-white mt-1 border-b border-white/10 pb-2">科研申报规划看板</h4>
            </div>

            {/* Custom Edit Title Component */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>选定题目内容</span>
                <button
                  onClick={() => setIsEditingTitle(!isEditingTitle)}
                  className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" /> {isEditingTitle ? "锁定" : "手改修改"}
                </button>
              </div>

              {isEditingTitle ? (
                <textarea
                  value={selectedTitle}
                  onChange={(e) => setSelectedTitle(e.target.value)}
                  rows={3}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:border-teal-500 focus:outline-none focus:ring-0"
                />
              ) : (
                <div className="bg-slate-800/60 p-3 rounded-lg text-xs leading-relaxed text-slate-200 font-medium">
                  {selectedTitle || "未指定研究题目"}
                </div>
              )}
            </div>

            {/* Custom Edit Scientific Problem */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>科学问题核心</span>
                <button
                  onClick={() => setIsEditingProblem(!isEditingProblem)}
                  className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" /> {isEditingProblem ? "锁定" : "手改修改"}
                </button>
              </div>

              {isEditingProblem ? (
                <textarea
                  value={selectedProblem}
                  onChange={(e) => setSelectedProblem(e.target.value)}
                  rows={3}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:border-teal-500 focus:outline-none focus:ring-0"
                />
              ) : (
                <div className="bg-slate-800/60 p-3 rounded-lg text-xs leading-relaxed text-slate-300">
                  {selectedProblem || "未指定拟解决科学问题"}
                </div>
              )}
            </div>

            {/* Custom Edit Innovation Point */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>课题最硬核突破口</span>
                <button
                  onClick={() => setIsEditingInnovation(!isEditingInnovation)}
                  className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" /> {isEditingInnovation ? "锁定" : "手改修改"}
                </button>
              </div>

              {isEditingInnovation ? (
                <textarea
                  value={selectedInnovation}
                  onChange={(e) => setSelectedInnovation(e.target.value)}
                  rows={3}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:border-teal-500 focus:outline-none focus:ring-0"
                />
              ) : (
                <div className="bg-slate-800/60 p-3 rounded-lg text-xs leading-relaxed text-slate-300">
                  {selectedInnovation || "未指定创新亮点"}
                </div>
              )}
            </div>

            {/* Primary Action Button to Synthesize Proposal */}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={onNextStep}
                disabled={!selectedTitle || isGeneratingProposal}
                className={`w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  selectedTitle && !isGeneratingProposal
                    ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/10"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }`}
              >
                {isGeneratingProposal ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                    <span>AI 专家极力编撰、论证中...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-slate-950 fill-slate-950 animate-bounce" />
                    <span>一键生成 3000 字申报书</span>
                  </>
                )}
              </button>
              <p className="text-[10px] text-slate-400 font-sans text-center mt-2">
                智能引用文献并搭建立项依据、技术路线、进度，预计耗时20~30秒
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
