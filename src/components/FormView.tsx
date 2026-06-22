import React, { useState, useEffect } from "react";
import { Project, DoctorInfo, FundConfig, ResearchBaseInfo } from "../types";
import { User, Award, Shield, FileText, ArrowLeft, Lightbulb, Zap, ArrowRight, Save } from "lucide-react";

interface FormViewProps {
  project: Project;
  onUpdateProject: (fields: Partial<Project>) => void;
  onBackToHome: () => void;
  onNextStep: () => void;
  isGeneratingTopics: boolean;
}

export default function FormView({ project, onUpdateProject, onBackToHome, onNextStep, isGeneratingTopics }: FormViewProps) {
  const [activeTab, setActiveTab] = useState<"doctor" | "fund" | "research">("doctor");

  // Local state for auto-save as user types, syncing with parent on change
  const [doctor, setDoctor] = useState<DoctorInfo>(project.doctorInfo);
  const [fund, setFund] = useState<FundConfig>(project.fundConfig);
  const [research, setResearch] = useState<ResearchBaseInfo>(project.researchBaseInfo);

  // Sync state if parent changes
  useEffect(() => {
    setDoctor(project.doctorInfo);
    setFund(project.fundConfig);
    setResearch(project.researchBaseInfo);
  }, [project.id]);

  const handleDoctorChange = (field: keyof DoctorInfo, value: string) => {
    const updated = { ...doctor, [field]: value };
    setDoctor(updated);
    onUpdateProject({ doctorInfo: updated });
  };

  const handleFundChange = (field: keyof FundConfig, value: string) => {
    const updated = { ...fund, [field]: value };
    setFund(updated);
    onUpdateProject({ fundConfig: updated });
  };

  const handleResearchChange = (field: keyof ResearchBaseInfo, value: string) => {
    const updated = { ...research, [field]: value };
    setResearch(updated);
    onUpdateProject({ researchBaseInfo: updated });
  };

  const isFormValid = () => {
    return (
      doctor.name.trim() !== "" &&
      doctor.department.trim() !== "" &&
      fund.hospitalName.trim() !== "" &&
      research.diseaseName.trim() !== "" &&
      research.clinicalProblem.trim() !== ""
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="form-view-container">
      {/* Top action bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> 返回首页列表
        </button>
        <div className="text-right">
          <span className="text-xs text-slate-400 block font-sans">基础信息配置节点 (1/4)</span>
          <h4 className="font-bold text-slate-900 text-sm">选择医院指南与临床科研要素配置</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Form Sub-steps Checklist Navigation */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab("doctor")}
            className={`w-full p-4 flex items-center gap-3 rounded-xl transition-all border text-left cursor-pointer ${
              activeTab === "doctor"
                ? "bg-teal-600 text-white border-teal-600 shadow-md"
                : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80"
            }`}
          >
            <User className="w-5 h-5 flex-shrink-0" />
            <div className="min-w-0">
              <h5 className="text-xs font-black uppercase tracking-wider">第一部分</h5>
              <p className="text-xs font-bold truncate">申报人医师信息</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("fund")}
            className={`w-full p-4 flex items-center gap-3 rounded-xl transition-all border text-left cursor-pointer ${
              activeTab === "fund"
                ? "bg-teal-600 text-white border-teal-600 shadow-md"
                : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80"
            }`}
          >
            <Shield className="w-5 h-5 flex-shrink-0" />
            <div className="min-w-0">
              <h5 className="text-xs font-black uppercase tracking-wider">第二部分</h5>
              <p className="text-xs font-bold truncate">项目申报单位及基金</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("research")}
            className={`w-full p-4 flex items-center gap-3 rounded-xl transition-all border text-left cursor-pointer ${
              activeTab === "research"
                ? "bg-teal-600 text-white border-teal-600 shadow-md"
                : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80"
            }`}
          >
            <FileText className="w-5 h-5 flex-shrink-0" />
            <div className="min-w-0">
              <h5 className="text-xs font-black uppercase tracking-wider">第三部分</h5>
              <p className="text-xs font-bold truncate">临床科研痛点要素</p>
            </div>
          </button>

          {/* Quick clinical tips info-box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mt-6 space-y-3">
            <h6 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 uppercase font-sans">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              如何精准生成？
            </h6>
            <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
              请务必在“临床科研痛点要素”部分如实写入您的<strong>核心临床问题</strong>、<strong>科研样本量（如500例回顾队列）</strong>，这将作为 RAG 检索及 AI 生成的医学事实依据，防止模型产生学术幻觉。
            </p>
          </div>
        </div>

        {/* Right Column: Form interactive contents */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          {/* Section 1: Doctor Information */}
          {activeTab === "doctor" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans">申报人医师信息</h3>
                <p className="text-xs text-slate-500 font-sans mt-0.5">请录入您的基本职称学历信息。AI 专家组会智能评估在“研发基础条件”中，团队层面的可行性适配。</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">姓名 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={doctor.name}
                    onChange={(e) => handleDoctorChange("name", e.target.value)}
                    placeholder="例如：张建国"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">科室 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={doctor.department}
                    onChange={(e) => handleDoctorChange("department", e.target.value)}
                    placeholder="例如：放射影像科"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">职称</label>
                  <select
                    value={doctor.title}
                    onChange={(e) => handleDoctorChange("title", e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  >
                    <option value="">请选择临床职称</option>
                    <option value="医师/住院医师">医师/住院医师</option>
                    <option value="主治医师">主治医师</option>
                    <option value="副主任医师">副主任医师</option>
                    <option value="主任医师">主任医师</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">学历学位</label>
                  <select
                    value={doctor.education}
                    onChange={(e) => handleDoctorChange("education", e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  >
                    <option value="">请选择学历学位</option>
                    <option value="医学学士">医学学士</option>
                    <option value="医学硕士">医学硕士</option>
                    <option value="医学博士">医学博士</option>
                    <option value="博士后在站/出站">博士后在站/出站</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTab("fund")}
                  className="px-5 py-2.5 bg-teal-50 border border-teal-100/80 text-teal-800 rounded-xl hover:bg-teal-100/60 transition-colors cursor-pointer text-xs font-bold inline-flex items-center gap-1.5"
                >
                  继续下一步：申报基金设定 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Section 2: Fund Configuration */}
          {activeTab === "fund" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans">项目申报单位及基金类型</h3>
                <p className="text-xs text-slate-500 font-sans mt-0.5">请录入要申请的基金名称与截止日期，系统将配合指南智能控制本案字数边界。</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">医院全称 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={fund.hospitalName}
                    onChange={(e) => handleFundChange("hospitalName", e.target.value)}
                    placeholder="例如：空军军医大学第一附属医院（西京医院）"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">申报基金类别</label>
                    <input
                      type="text"
                      value={fund.category}
                      onChange={(e) => handleFundChange("category", e.target.value)}
                      placeholder="例如：院级自由探索临床专项或青年课题"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">推荐申报截止时间</label>
                    <input
                      type="date"
                      value={fund.deadline}
                      onChange={(e) => handleFundChange("deadline", e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between">
                <button
                  type="button"
                  onClick={() => setActiveTab("doctor")}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer text-xs font-bold"
                >
                  返回上一步
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("research")}
                  className="px-5 py-2.5 bg-teal-50 border border-teal-100/80 text-teal-800 rounded-xl hover:bg-teal-100/60 transition-colors cursor-pointer text-xs font-bold inline-flex items-center gap-1.5"
                >
                  继续下一步：科研痛点配置 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Section 3: Research Base Parameters */}
          {activeTab === "research" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans">临床科研痛点要素</h3>
                <p className="text-xs text-slate-500 font-sans mt-0.5">请确定您关心的临床靶标（疾病病理）以及具备的数据资产。此部分为核心生成的关键燃料。</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">探索之疾病/病理简称 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      value={research.diseaseName}
                      onChange={(e) => handleResearchChange("diseaseName", e.target.value)}
                      placeholder="例如：原发性小肝癌、肺腺癌MVI、糖尿病肾病网病"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">拟计划临床样本量与数据来源</label>
                    <input
                      type="text"
                      value={research.sampleSize}
                      onChange={(e) => handleResearchChange("sampleSize", e.target.value)}
                      placeholder="例如：500例连续病例CT数据、1000例RNA测序"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">具体临床未解之痛点或当前瓶颈 <span className="text-red-500">*</span></label>
                  <textarea
                    rows={4}
                    value={research.clinicalProblem}
                    onChange={(e) => handleResearchChange("clinicalProblem", e.target.value)}
                    placeholder="此处越丰富，生成的逻辑越缜密真实。例如：早期前列腺癌在T2加权成像上易混淆，或小肝癌早期微血管侵犯病灶隐匿、动脉强化退染极快导致常规漏诊，目前依靠微切病理极度滞后。"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase mb-2 font-sans">临床数据本底及质量核验细节</label>
                  <input
                    type="text"
                    value={research.dataSource}
                    onChange={(e) => handleResearchChange("dataSource", e.target.value)}
                    placeholder="例如：西京医院2018至2023年间PACS归档连续病例，并有术后病理石蜡块比对验证"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setActiveTab("fund")}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer text-xs font-bold"
                >
                  返回上一步
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!isFormValid() || isGeneratingTopics}
                    onClick={onNextStep}
                    className={`px-8 py-3 rounded-xl transition-all font-bold flex items-center gap-2 cursor-pointer shadow-sm text-sm ${
                      isFormValid()
                        ? "bg-teal-600 hover:bg-teal-700 text-white shadow-emerald-700/10"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {isGeneratingTopics ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>AI 临床知识检索、选题生成中...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-amber-300" />
                        <span>智能推荐科学选题 & 创新点</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
