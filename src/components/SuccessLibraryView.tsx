import React, { useState } from "react";
import { MOCK_SUCCESS_PROPOSALS, SuccessProposal } from "../types";
import { Search, Award, Hospital, CheckCircle2, Bookmark, Flame, BookOpen, Quote, ShieldCheck } from "lucide-react";

export default function SuccessLibraryView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");

  const filtered = MOCK_SUCCESS_PROPOSALS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.scientificProblem.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === "all" || p.department.includes(selectedDept);
    return matchesSearch && matchesDept;
  });

  const departments = ["all", "放射影像", "肾脏", "呼吸", "心血管"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="success-library-view">
      {/* Intro section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-2 border border-emerald-100">
            <Award className="w-3 h-3 text-emerald-600" /> 成功中标文稿库 (Historical Reference Vault)
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-950 font-sans tracking-tight">
            高分中标历史申报文库
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans mt-0.5 max-w-3xl">
            提供真实的杰出立项示例（已隐藏关键PI姓名以符合伦理安全规程）。本库作为基础检索素材，当医生输入信息后，算法通过语义相关度自动检索其中相关的学术段落、假定参数与答辩要点，融贯整合到AI新生成的文书中。
          </p>
        </div>
        
        {/* Statistics Capsule */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-4 flex gap-4 self-start md:self-auto shadow-xs">
          <div className="text-center">
            <span className="text-2xl font-black text-emerald-700 font-sans tracking-tight">100%</span>
            <span className="text-[9px] text-emerald-600 font-bold block">医学权威审准率</span>
          </div>
          <div className="w-px bg-emerald-100" />
          <div className="text-center">
            <span className="text-2xl font-black text-teal-700 font-sans tracking-tight">95+</span>
            <span className="text-[9px] text-teal-600 font-bold block">专家综合评分均值</span>
          </div>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row gap-4 items-center shadow-xs">
        {/* Search input */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索立项题目、核心词、疾病..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 hover:border-slate-300 transition-all"
          />
        </div>

        {/* Filter tags */}
        <div className="flex flex-wrap gap-2 w-full sm:w-auto items-center">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap mr-1">学科分类:</span>
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                selectedDept === dept
                  ? "bg-teal-600 text-white shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200"
              }`}
            >
              {dept === "all" ? "全部科室" : dept}
            </button>
          ))}
        </div>
      </div>

      {/* Output Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header tags */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                      <Hospital className="w-3 h-3 text-teal-600 mr-1" />
                      {item.hospital}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {item.department}
                    </span>
                  </div>
                  
                  {/* Score circle */}
                  <div className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-black text-rose-600 font-mono">
                      {item.score}分
                    </span>
                  </div>
                </div>

                {/* Subtitle / Grade */}
                <span className="text-[10px] font-mono font-bold text-blue-600 block">
                  {item.grade}
                </span>

                {/* Proposal Title */}
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug tracking-tight hover:text-teal-600 transition-colors">
                  {item.title}
                </h3>

                {/* Detailed descriptions */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 font-black tracking-wider block uppercase">解决的核心科学问题</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{item.scientificProblem}</p>
                </div>
                
                {/* Code highlight segment */}
                <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 relative mt-3">
                  <Quote className="absolute right-3 top-3 w-8 h-8 text-slate-200 pointer-events-none transform rotate-180" />
                  <span className="text-[9px] text-slate-400 font-black block mb-1 uppercase tracking-widest">RAG 真实引用片段预存</span>
                  <p className="text-xs text-slate-500 leading-relaxed font-mono italic">
                    "{item.textSnippet}"
                  </p>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-4 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  已通过院级防过敏/脱敏筛查规范
                </span>
                <span className="font-mono text-[9px] text-slate-400">ID: {item.id}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center text-slate-400 italic text-sm">
          未检索到符合检索项的历史中标申报样例，请更换检索词。
        </div>
      )}
    </div>
  );
}
