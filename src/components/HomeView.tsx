import React from "react";
import { Project, HOSPITAL_TEMPLATES } from "../types";
import { PlusCircle, FileText, ClipboardList, TrendingUp, Calendar, ChevronRight, BookOpen, Trash2, ShieldCheck, HelpCircle, Award } from "lucide-react";
import { motion } from "motion/react";

interface HomeViewProps {
  projects: Project[];
  onCreateProject: (hospitalTemplateId?: string) => void;
  onSelectProject: (id: string) => void;
  onDeleteProject: (id: string, e: React.MouseEvent) => void;
}

export default function HomeView({ projects, onCreateProject, onSelectProject, onDeleteProject }: HomeViewProps) {
  // Calculate handy statistics for the dashboard
  const totalProjects = projects.length;
  const reviewedProjects = projects.filter(p => p.expertReview).length;
  const averageScore = projects.reduce((acc, p) => acc + (p.expertReview?.overallScore || 0), 0) / (reviewedProjects || 1);
  const highestScore = projects.reduce((max, p) => {
    const s = p.expertReview?.overallScore || 0;
    return s > max ? s : max;
  }, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="home-view-container">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
          <FileText className="w-96 h-96" />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-4 border border-teal-400/30">
            <ShieldCheck className="w-3.5 h-3.5" /> 三甲医院主治、青研、博后首选智能科研辅助
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-sans mb-3 text-white leading-tight">
            帮助临床医生 3 小时内 <br className="sm:hidden" />
            完成高水准院级基金申报初稿
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mb-6 font-sans leading-relaxed">
            融合专家评审模型与高价值中标申请书语料，自动化分析临床问题、生成立项依据、设计前沿算法技术路线，并同步开展四维专家组盲审优化，助力高效科研产出。
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onCreateProject()}
              id="btn-create-project-primary"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-bold rounded-xl transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-emerald-500/20 cursor-pointer text-sm sm:text-base"
            >
              <PlusCircle className="w-5 h-5 text-slate-950" />
              立即创建申报项目
            </button>
            <a 
              href="#templates-section"
              className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2 text-sm sm:text-base"
            >
              <BookOpen className="w-4 h-4 text-teal-300" />
              浏览适配医院模板
            </a>
          </div>
        </div>
      </div>

      {/* Quantitative Stats Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 font-sans">我的申报项目</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">{totalProjects} 个</h3>
          </div>
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
            <ClipboardList className="w-6 h-6" />
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 font-sans">完成 AI 专家评审</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">{reviewedProjects} 个</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 font-sans">AI 盲审平均得分</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">
              {reviewedProjects > 0 ? averageScore.toFixed(0) : "--"} 分
            </h3>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 font-sans">最高预测评分</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-1 font-mono">
              {reviewedProjects > 0 ? `${highestScore} 分` : "--"}
            </h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2/3 - Projects List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 font-sans flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-600" />
              我的申报项目 ({totalProjects})
            </h3>
            {totalProjects > 0 && (
              <span className="text-xs text-slate-500 font-sans">点击项目继续编辑申报书</span>
            )}
          </div>

          {totalProjects === 0 ? (
            <div className="bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
              <ClipboardList className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h4 className="text-sm font-semibold text-slate-900 mb-1">暂无立项项目</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
                您可以选择从空白创建，或使用下方右侧推荐的知名三甲医院现成申报书模板一键开始。
              </p>
              <button
                onClick={() => onCreateProject()}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg text-xs transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" /> 快速新建首个项目
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => {
                const step = !project.selectedTitle 
                  ? { label: "1. 完善信息", color: "bg-amber-100 text-amber-800" }
                  : !project.proposalContent
                  ? { label: "2. 选题与创新", color: "bg-blue-100 text-blue-800" }
                  : !project.expertReview
                  ? { label: "3. 申报生成中", color: "bg-purple-100 text-purple-800" }
                  : { label: "4. 评审与导出", color: "bg-emerald-100 text-emerald-800" };

                const titleText = project.selectedTitle || `新建申报项目 [未选题]`;
                const isDemo = project.id === "default-xijing-01";

                return (
                  <div
                    key={project.id}
                    id={`project-card-${project.id}`}
                    onClick={() => onSelectProject(project.id)}
                    className="p-5 bg-white hover:bg-slate-50/70 border border-slate-200/80 hover:border-teal-300 rounded-2xl transition-all duration-300 cursor-pointer shadow-xs group relative"
                  >
                    {isDemo && (
                      <span className="absolute -top-2 left-6 bg-red-500 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                        临床高保真经典范式
                      </span>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2 flex-1 min-w-0">
                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${step.color}`}>
                            {step.label}
                          </span>
                          <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(project.updatedAt).toLocaleDateString("zh-CN")}
                          </span>
                          <span className="text-xs text-slate-500">
                            {project.doctorInfo.department || "放射影像"} · {project.doctorInfo.name || "医生"}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-base font-bold text-slate-950 font-sans group-hover:text-teal-700 transition-colors truncate">
                          {titleText}
                        </h4>

                        {/* Content snippet */}
                        <p className="text-xs text-slate-500 line-clamp-1">
                          {project.researchBaseInfo.clinicalProblem || "未填写临床痛点"}
                        </p>
                      </div>

                      {/* Score Indicator & Action */}
                      <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                        {project.expertReview ? (
                          <div className="text-right">
                            <p className="text-[10px] text-slate-400 font-sans uppercase">评审预测得分</p>
                            <span className="text-2xl font-black text-emerald-600 font-mono">
                              {project.expertReview.overallScore}
                            </span>
                            <span className="text-xs text-slate-400 font-sans"> / 100</span>
                          </div>
                        ) : (
                          <div className="text-right text-slate-400 text-xs font-sans italic">
                            申报书未评审
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          {/* Delete action button */}
                          <button
                            onClick={(e) => onDeleteProject(project.id, e)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="删除项目"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="p-1.5 bg-slate-100 group-hover:bg-teal-100 text-slate-400 group-hover:text-teal-600 rounded-lg transition-all">
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right 1/3 - Hospital Templates Selector */}
        <div id="templates-section" className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <h3 className="text-md font-bold text-slate-900 font-sans mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-teal-600" />
              医院专属申报模板书 (20 份已内置)
            </h3>
            <p className="text-xs text-slate-500 font-sans mb-4">
              点击下方模板快速新建对应的申报书，系统将自动对齐各大三甲医院的字数、格式与规则约束。
            </p>

            <div className="divide-y divide-slate-100">
              {HOSPITAL_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => onCreateProject(tpl.id)}
                  className="py-3 hover:bg-slate-50/50 cursor-pointer pr-2 transition-all flex items-start gap-3 group"
                >
                  <div className="mt-1 bg-slate-100 group-hover:bg-teal-50 group-hover:text-teal-600 p-1.5 rounded text-slate-500 transition-colors">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-slate-800 group-hover:text-teal-700 transition-colors truncate">
                      {tpl.name}
                    </h5>
                    <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                      地区专享: {tpl.region} | 自动契合指南规则
                    </p>
                  </div>
                  <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-teal-500 self-center transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-teal-50/60 border border-teal-100/80 p-5 rounded-2xl space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <HelpCircle className="w-3.5 h-3.5 text-teal-600" /> 种子用户免费特约反馈
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              当前系统正处于免费内测期。目标赋能临床医生将原本需要的 24 小时文案苦活缩减至 30 分钟。我们会确保文献来源真实。欢迎申请加入 10 位种子用户顾问专家群。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
