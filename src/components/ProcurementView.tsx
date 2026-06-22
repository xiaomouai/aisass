import React, { useState } from "react";
import { Building, Award, ShieldCheck, Mail, Phone, Users, Wallet, CheckCircle, FileText, UploadCloud, ChevronRight, HelpCircle, ArrowUpRight } from "lucide-react";

export default function ProcurementView() {
  // Seat state
  const [seats, setSeats] = useState<number>(100);
  const [duration, setDuration] = useState<number>(2); // years
  const [isRfpOpen, setIsRfpOpen] = useState(false);
  const [rfpSubmitted, setRfpSubmitted] = useState(false);
  
  // Custom guideline upload simulated states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; status: string }[]>([
    { name: "2026年西京医院临床科研青年基金指南官方全文.pdf", size: "2.4 MB", status: "已完成语义编译" },
    { name: "空军军医大学关于加强学术合规性管理防止学术幻觉的通告.docx", size: "840 KB", status: "已完成语义编译" }
  ]);
  const [guidelineText, setGuidelineText] = useState("");

  const basePricePerSeatYear = 1500; // 1500RMB per seat-year
  const rawTotal = seats * duration * basePricePerSeatYear;
  // Apply bulk discount: >150 seats: 30% off, >80 seats: 20% off, other: 10% off
  const discountRate = seats >= 150 ? 0.7 : seats >= 80 ? 0.8 : 0.9;
  const finalPrice = Math.round(rawTotal * discountRate);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setIsUploading(true);
      setTimeout(() => {
        setUploadedFiles(prev => [
          ...prev,
          { name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`, status: "已完成语义编译" }
        ]);
        setIsUploading(false);
      }, 1500);
    }
  };

  const handleRfpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRfpSubmitted(true);
    setTimeout(() => {
      setIsRfpOpen(false);
      setRfpSubmitted(false);
      alert("您的机构免费试用及专属RFP询价申请已成功递交！ResearchPilot 华西/西京大客户专属医药客户经理将在1小时内与您电话沟通，并协助生成试用激活License。");
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="procurement-view-wrapper">
      {/* Visual Title and overview */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2 border border-blue-100">
            <Building className="w-3.5 h-3.5" /> 机构科研处 B2B 控制台 (Hospital Enterprise Administration)
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-950 font-sans tracking-tight">
            机构采购与医院定制管理中心
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-4xl mt-1 leading-relaxed">
            为医院<strong>科研处、学科办、放射科影像部、大内科</strong>等单位提供一站式专有内网私有部署/SAAS多席位管理。支持导入医院独立特有指南红线，监测全院基金申报书生成质量，从而极大提高全院青年基金申报质量、合规率与通过可能性。
          </p>
        </div>
      </div>

      {/* Grid of indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
          <span className="text-xs text-slate-400 font-medium font-sans">医院全院席位额度</span>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight">120</span>
            <span className="text-xs text-slate-400">/ 150 席</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-teal-600 h-full rounded-full" style={{ width: "80%" }} />
          </div>
          <span className="text-[10px] text-teal-600 font-bold block mt-2">剩余 30 个激活名额</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
          <span className="text-xs text-slate-400 font-medium font-sans">全院初稿生成数量</span>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight">420</span>
            <span className="text-xs text-slate-400">份文稿</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: "65%" }} />
          </div>
          <span className="text-[10px] text-blue-600 font-bold block mt-2">本月申报季活跃度上涨45%</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
          <span className="text-xs text-slate-400 font-medium font-sans">全院立项初审通过率</span>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-xl sm:text-3xl font-black text-slate-940 font-mono tracking-tight text-emerald-600">94.3%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-600 h-full rounded-full" style={{ width: "94.3%" }} />
          </div>
          <span className="text-[10px] text-emerald-600 font-bold block mt-2">高于未用辅导科室 35%</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs animate-pulse">
          <span className="text-xs text-slate-400 font-medium font-sans">科研处专属授权时效</span>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-xl sm:text-2xl font-black text-amber-600 font-sans tracking-tight">剩余 286 天</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: "75%" }} />
          </div>
          <span className="text-[10px] text-amber-600 font-bold block mt-2">VIP 协议到期日: 2027-04-15</span>
        </div>
      </div>

      {/* Layout Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Hospital custom guidelines uploader */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950 font-sans tracking-tight">
                ① 拟用医院特色指南与合规红线注入
              </h3>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                上传贵院官方最新印发的科研基金通知文件或合规格式，模型将瞬间自动分词并对立项格式约束、格式限制进行“零幻觉”编译强对齐。
              </p>
            </div>

            {/* Drag & Drop uploader area */}
            <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 hover:border-teal-500 transition-all relative">
              <input 
                type="file" 
                id="guideline-file-upload" 
                onChange={handleFileUpload} 
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                accept=".pdf,.doc,.docx,.txt"
              />
              <UploadCloud className="w-8 h-8 text-teal-600 mx-auto mb-2 animate-bounce" />
              <h5 className="text-xs font-bold text-slate-700">拖拽文件至此区域，或点击本地上传</h5>
              <p className="text-[10px] text-slate-400 mt-1">支持常见 PDF, DOC, DOCX 格式。文件不超过 20MB</p>
              {isUploading && (
                <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center rounded-xl">
                  <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-semibold text-teal-900 mt-2 font-mono">语义网络关系抽取中...</span>
                </div>
              )}
            </div>

            {/* Manual guideline text input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-500 font-bold">手动录入自定义申报要求（创新红线）:</label>
              <textarea
                placeholder="例如: 1. 西京医院放射影像项目必须配有三临床验证队列；2. 针对MVI等痛点，拟重点评判其抗幻觉及文献真实度..."
                value={guidelineText}
                onChange={(e) => setGuidelineText(e.target.value)}
                rows={3}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all resize-none"
              />
            </div>

            {/* Showing uploaded list with semantic mapping */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 font-black block uppercase tracking-wider">已编译成功的定制医院指南</span>
              <div className="space-y-2">
                {uploadedFiles.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                    <div className="flex items-center gap-2 max-w-[75%]">
                      <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="truncate text-slate-700 font-medium">{f.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-slate-400 font-mono">{f.size}</span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] bg-teal-50 border border-teal-100 text-teal-700 font-bold">✓ {f.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: License Price Calculator & B2B Pilot Application */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950 font-sans tracking-tight">
                ② 团队大客户席位定价与询价计算
              </h3>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                支持高弹性的阶梯医院级订购（订购数量越多，起签年限越长，享有的国自然专家离线审阅特惠越大）。
              </p>
            </div>

            {/* Slider 1: Seats selection */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-bold">授权医生激活席位数:</span>
                <span className="text-sm font-black text-slate-900 font-mono">{seats} 席</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-sans">
                <span>10席 (科室级)</span>
                <span>150席 (大型三甲全院级)</span>
                <span>500席 (医疗集团集团级)</span>
              </div>
            </div>

            {/* Button group: Duration years selection */}
            <div className="space-y-2">
              <span className="text-xs text-slate-500 font-bold block">起签合作期限:</span>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setDuration(yr)}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      duration === yr
                        ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
                    }`}
                  >
                    {yr} 年期合约 {yr > 1 && <span className="scale-90 bg-red-100 text-red-800 px-1 py-0.5 rounded text-[8px] animate-pulse">立折</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Price display */}
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>基础全款 (单价 ¥1500/席/年)</span>
                <span className="line-through font-mono">¥{rawTotal}</span>
              </div>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold">机构大客户专属阶梯折扣</span>
                <span className="font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-black">
                  {seats >= 150 ? "70%折 (特惠)" : seats >= 80 ? "80%折" : "90%折"}
                </span>
              </div>

              <div className="h-px bg-white/10" />

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-bold uppercase">全包协议估算年费售价</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white">
                    ¥{finalPrice.toLocaleString()}
                  </span>
                </div>
                
                {/* Apply pilot trigger */}
                <button
                  type="button"
                  onClick={() => setIsRfpOpen(true)}
                  className="px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition-all shadow-md hover:scale-105"
                >
                  申请开通免费试用 <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RFP Application Modal Drawer */}
      {isRfpOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-w-md w-full relative space-y-5">
            <div>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 rounded-full">企业级专享申请</span>
              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight mt-1.5">
                递交机构专属免费试用开通与商务 RFI
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                提交后，大客户专干将与您联络并为您院下活跃医生一次性开通30天的完全免费授权，并协助导入贵院的PDF指南细则。
              </p>
            </div>

            <form onSubmit={handleRfpSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">医疗机构/医院全称 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如：空军军医大学第一附属医院（西京医院）"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600 font-bold block">申请科室/处室 *</label>
                  <input
                    type="text"
                    required
                    placeholder="例如：放射影像科 / 科研处"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-600 font-bold block">申请人代表姓名 *</label>
                  <input
                    type="text"
                    required
                    placeholder="例如：张建国"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">科室工作电话 / 手机号 *</label>
                <input
                  type="tel"
                  required
                  placeholder="请输入您的手机或固话，以便发送激活 license"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setIsRfpOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs rounded-xl cursor-pointer transition-all"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={rfpSubmitted}
                  className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow"
                >
                  {rfpSubmitted ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>提交中...</span>
                    </>
                  ) : (
                    <span>递交机构开通申请</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
