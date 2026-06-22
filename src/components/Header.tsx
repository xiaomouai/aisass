import React from "react";
import { ShieldCheck, Database, Award, Compass, Search } from "lucide-react";

interface HeaderProps {
  saving: boolean;
  activeProjectName?: string;
  onBackToHome?: () => void;
}

export default function Header({ saving, activeProjectName, onBackToHome }: HeaderProps) {
  return (
    <header className="border-b border-slate-205 bg-white sticky top-0 z-40 h-[60px] flex items-center justify-between px-6 shadow-2xs select-none">
      
      {/* Feishu Left Breadcrumb & Product name */}
      <div className="flex items-center gap-2.5">
        <div 
          onClick={onBackToHome}
          className="flex items-center gap-2 cursor-pointer group"
          id="header-breadcrumb-brand"
        >
          <span className="w-2.5 h-2.5 rounded bg-blue-600 group-hover:scale-125 transition-transform" />
          <h1 className="font-sans font-extrabold text-sm text-slate-800 tracking-tight flex items-center gap-1.5">
            科研智申 <span className="text-[10px] bg-slate-100 text-slate-500 font-mono font-bold px-1.5 py-0.2 rounded">ResearchPilot Enterprise</span>
          </h1>
        </div>

        {activeProjectName && (
          <div className="hidden lg:flex items-center gap-1 text-slate-300 font-bold text-xs select-none">
            <span>/</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-850 rounded-full text-[11px] font-semibold border border-blue-100/50 max-w-[240px] truncate">
              <Database className="w-3 h-3 text-blue-600 flex-shrink-0" />
              <span className="truncate">项目: {activeProjectName}</span>
            </div>
          </div>
        )}
      </div>

      {/* Feishu Center Global Search Bar mockup */}
      <div className="hidden md:flex items-center gap-2 bg-[#f0f2f5] hover:bg-[#e7e9ed] transition-colors border border-transparent px-3 py-1 w-80 rounded-lg cursor-pointer">
        <Search className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-xs text-slate-400 font-sans font-medium">搜索或输入学术指令...</span>
        <kbd className="ml-auto text-[9px] bg-white border border-slate-200 text-slate-400 font-mono px-1 rounded-sm shadow-3xs">⌘ K</kbd>
      </div>

      {/* Feishu Right Controls (Persistence & Workspace Badge) */}
      <div className="flex items-center gap-4">
        {/* Save indicator pill */}
        <div>
          {saving ? (
            <div className="flex items-center gap-1.5 text-[11px] text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md animate-pulse border border-amber-100/60 font-medium">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              <span>智能云端同步中...</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[11px] text-blue-600 bg-blue-50/50 px-2.5 py-1 rounded-md border border-blue-100/40 font-medium">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              <span>数据已实时同步</span>
            </div>
          )}
        </div>

        <div className="h-4 w-px bg-slate-200" />

        {/* User context info */}
        <div className="flex items-center gap-1.5 bg-slate-50/80 px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600">
          <Award className="w-3.5 h-3.5 text-blue-600" />
          <span>西京医院重点课题组</span>
        </div>
      </div>

    </header>
  );
}
