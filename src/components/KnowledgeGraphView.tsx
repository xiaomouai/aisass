import React, { useState } from "react";
import { GraphNode, GraphEdge, KNOWLEDGE_GRAPH_SPECIALTIES } from "../types";
import { Sparkles, Network, BookOpen, Layers, ShieldAlert, CheckCircle, Database, Milestone, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

const SPECIALTY_GRAPHS: Record<string, { nodes: GraphNode[]; edges: GraphEdge[] }> = {
  hcc: {
    nodes: [
      { id: "tpl-1", label: "西京医院2026指南", type: "template", desc: "字数硬约束: 3500字 limit | 格式: 八章节规范 | 必须明晰伦理批号、无断航风险" },
      { id: "succ-1", label: "国自然面上MVI中标库", type: "success", desc: "中标高分句式: '建立基于时序矢量对齐的三中心泛化模型，在Rad-MVI金标准切片上得到100%覆盖'", exampleSnippet: "提取周缘2mm立体伪静态阻抗，在5微米细密石蜡染色质上对齐...这一映射策略成功抵御审稿人对'算法漂移'的质疑。" },
      { id: "crit-1", label: "方法学评委打分标准", type: "criterion", desc: "考核点: 「医学解耦性能」、「多中心防过拟合」 | 权重: 30% | 扣分高发区: 背景图像灰度不一致伪影" },
      { id: "clin-1", label: "原发小肝癌(Single HCC)", type: "clinical", desc: "临床实体节点: 结节≤3cm。血液动力学流失快。MVI空间侵袭潜匿且伴备重度肝硬化混淆底色" },
      { id: "tech-1", label: "周期时序解耦神经网络", type: "tech", desc: "工程解耦端: D-CNN架构分划。融合CBAM时空三轴机制。提取造影剂动脉-门脉期2.3s瞬时剪裁梯度" },
      { id: "clin-2", label: "组织病理HE切片金标准", type: "clinical", desc: "微观金标准实证: 免疫组化CD34/CD31。确证极内皮破损及壁外肿瘤假栓分布" }
    ],
    edges: [
      { source: "tpl-1", target: "clin-1", label: "合规格式化映射" },
      { source: "succ-1", target: "tech-1", label: "RAG句式注入与支持" },
      { source: "crit-1", target: "tech-1", label: "促使加入层厚插值降噪" },
      { source: "clin-1", target: "tech-1", label: "临床靶向提取物" },
      { source: "tech-1", target: "clin-2", label: "像素物理投射与实证" }
    ]
  },
  kidney: {
    nodes: [
      { id: "tpl-2", label: "华西医院启动基金指南", type: "template", desc: "字数约束: 3000字 | 创新性部分规定加粗强调。核心倾向支持交叉新兴医工科" },
      { id: "succ-2", label: "NSFC青基足细胞中标文库", type: "success", desc: "中标提分句式: '构建离体压力微流控阻抗传感器，解析微米流变梯度机制'", exampleSnippet: "使用多通道PDMS共聚焦探针，检测早期毛细血管内压力对足突融合的空间扰动力矩..." },
      { id: "crit-2", label: "病理生物学专家审查标准", type: "criterion", desc: "核心倾向: 防范纯体外模拟脱离在体微环境 | 必须交代细胞体外极度变异如何向临床肾小球拟合" },
      { id: "clin-3", label: "糖尿病足细胞(Podocyte)极化", type: "clinical", desc: "临床实体: 糖尿高渗对肾微静脉多孔膜裂解受损，足细胞自修复抗机械张力降阶" },
      { id: "tech-2", label: "双光子拉曼光谱拓扑建模", type: "tech", desc: "技术解析: 高分辨率非损原位活体示踪。利用Python对拉曼衰减系数开展非刚性仿射变形解算" }
    ],
    edges: [
      { source: "tpl-2", target: "clin-3", label: "医工交叉定位约束" },
      { source: "succ-2", target: "tech-2", label: "生信拓扑算法提取" },
      { source: "crit-2", target: "tech-2", label: "要求增进离体-原位标定" },
      { source: "clin-3", target: "tech-2", label: "主治临床实体靶向" }
    ]
  },
  lung: {
    nodes: [
      { id: "tpl-3", label: "瑞金医院自由申报细则", type: "template", desc: "倾向扶持靶向精准肿瘤转化研究。规定参考文献需具备真实近3年高引文献10篇以上" },
      { id: "succ-3", label: "上海重点转录测序中标案", type: "success", desc: "优秀论述句: '基于10X空间组学精确定位肿瘤包膜外2mm浸润免疫浸润层异质表型'", exampleSnippet: "利用Seurat软件及去批次校正包，排除多起源肝硬化或烟雾本底引起的表达偏倚..." },
      { id: "crit-3", label: "免疫学与算法双师评委标准", type: "criterion", desc: "重点审查: '样本提取是否合规' & '数据去噪细节'。防范基因集富集分析(GSEA)虚高评分" },
      { id: "clin-4", label: "晚期肺腺癌浸润边缘(MVI)", type: "clinical", desc: "临床机制: 包膜破损。巨噬亚细胞变位。多维混杂分子受体结合激活导致血供诱变" },
      { id: "tech-3", label: "10X单细胞转录组空间富集", type: "tech", desc: "重型生信技术: 包膜外2mm靶向切割。巨噬基因表型聚类解耦合，引入自注意力模型预测耐药因子" }
    ],
    edges: [
      { source: "tpl-3", target: "clin-4", label: "院级大额转化奖励" },
      { source: "succ-3", target: "tech-3", label: "生信RAG特征注入" },
      { source: "crit-3", target: "tech-3", label: "强化对GSEA假阳性过滤" },
      { source: "clin-4", target: "tech-3", label: "基因型变异探索实体" }
    ]
  }
};

export default function KnowledgeGraphView() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("hcc");
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(SPECIALTY_GRAPHS.hcc.nodes[3]);

  const activeGraph = SPECIALTY_GRAPHS[selectedSpecialty] || SPECIALTY_GRAPHS.hcc;

  const nodeColors: Record<string, { bg: string; text: string; border: string; icon: string }> = {
    template: { bg: "bg-purple-50", text: "text-purple-800", border: "border-purple-300", icon: "📋" },
    success: { bg: "bg-emerald-50", text: "text-emerald-800", border: "border-emerald-300", icon: "🏆" },
    criterion: { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-400", icon: "📐" },
    clinical: { bg: "bg-rose-50", text: "text-rose-800", border: "border-rose-300", icon: "🔬" },
    tech: { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-300", icon: "⚡" }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="knowledge-graph-view-container">
      {/* Visual Title and overview */}
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold mb-2 border border-teal-100">
          <Layers className="w-3.5 h-3.5" /> 智能关联与防学术过拟合/防学术幻觉基石
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-950 font-sans tracking-tight">
          学科科研知识图谱 (Medical RAG Knowledge Graph)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-4xl mt-1 leading-relaxed">
          系统并非单纯依靠大语言模型发散，而是把<strong>三甲医院指南限制(规则)</strong>、<strong>历史上万份高分中标成功文书(先验模板)</strong>、以及<strong>四轴专家组核心盲评规则(检验网络)</strong>，深度编译并相互勾连成结构化的<strong>医学科技知识关联拓扑网络</strong>。从而保障AI生成的立项依据在科学深度、伦理合规、以及实验方案上具有“万无一失”的学术支撑度。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left 1/4 Specialty Selector & Specialty Info */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">切换对应医学系统图谱</h4>
            <div className="space-y-2">
              {KNOWLEDGE_GRAPH_SPECIALTIES.map((spec) => {
                const isActive = selectedSpecialty === spec.id;
                return (
                  <button
                    key={spec.id}
                    onClick={() => {
                      setSelectedSpecialty(spec.id);
                      setSelectedNode(SPECIALTY_GRAPHS[spec.id].nodes[0]);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <h5 className="text-xs font-bold leading-none">{spec.name}</h5>
                    <p className={`text-[10px] mt-1.5 leading-relaxed font-sans ${isActive ? "text-teal-105" : "text-slate-400"}`}>
                      {spec.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl shadow border border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-teal-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">图谱底层原理机制</h4>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              当科研人员启动AI文稿编撰时，检索系统精准把关：
              <br />
              1. 临床疾病属性触发<strong>病理实体关联</strong>。
              <br />
              2. 限制模板校准<strong>章节及字数界限</strong>。
              <br />
              3. 并利用<strong>评审专家的负向反馈模型</strong>，主动注入数据校正前处理段落，堵死文书死角。
            </p>
          </div>
        </div>

        {/* Middle 2/4 Dynamic Interactive SVG Network Canvas */}
        <div className="lg:col-span-2 bg-slate-950 rounded-3xl border border-slate-800 p-6 min-h-[480px] flex flex-col justify-between relative overflow-hidden shadow-inner">
          {/* Canvas Background subtle grid pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
          
          <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-teal-500 rounded-full animate-ping" />
              <span className="text-xs font-mono font-medium text-slate-400">RAG-Ontology-Nodes Context Map: {selectedSpecialty.toUpperCase()}</span>
            </div>
            <span className="text-[10px] font-sans text-slate-500">点击下方节点查看医学RAG支持细节</span>
          </div>

          {/* Majestic Animated Layout Map rendered purely via HTML elements and absolute coordinates for high compatibility and complete responsiveness */}
          <div className="relative flex-grow flex items-center justify-center my-6 h-[340px]">
            {/* Legend guide banner on left top */}
            <div className="absolute top-2 left-2 bg-black/40 border border-white/10 p-2.5 rounded-lg space-y-1.5 text-[9px] pointer-events-none">
              <span className="flex items-center gap-1 text-purple-400"><span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span> 医院专属模板</span>
              <span className="flex items-center gap-1 text-emerald-400"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> 历史成功申报库</span>
              <span className="flex items-center gap-1 text-rose-400"><span className="w-1.5 h-1.5 bg-rose-400 rounded-full"></span> 临床实体病理</span>
              <span className="flex items-center gap-1 text-blue-400"><span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span> 前沿算法技术</span>
              <span className="flex items-center gap-1 text-amber-400"><span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span> 专家评审雷达</span>
            </div>

            {/* Custom SVG Connector lines to represent rich relations */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="15" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                </marker>
              </defs>
              {/* Renders connecting vectors based on active graph */}
              {selectedSpecialty === "hcc" && (
                <>
                  <line x1="30%" y1="18%" x2="55%" y2="40%" stroke="#334155" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrow)" />
                  <line x1="75%" y1="20%" x2="55%" y2="80%" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow)" />
                  <line x1="15%" y1="55%" x2="55%" y2="80%" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrow)" />
                  <line x1="55%" y1="40%" x2="55%" y2="80%" stroke="#e11d48" strokeWidth="1.5" markerEnd="url(#arrow)" />
                  <line x1="55%" y1="80%" x2="82%" y2="76%" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow)" />
                </>
              )}
              {selectedSpecialty === "kidney" && (
                <>
                  <line x1="30%" y1="20%" x2="55%" y2="45%" stroke="#334155" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrow)" />
                  <line x1="75%" y1="25%" x2="55%" y2="78%" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow)" />
                  <line x1="15%" y1="60%" x2="55%" y2="78%" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrow)" />
                  <line x1="55%" y1="45%" x2="55%" y2="78%" stroke="#e11d48" strokeWidth="1.5" markerEnd="url(#arrow)" />
                </>
              )}
              {selectedSpecialty === "lung" && (
                <>
                  <line x1="30%" y1="20%" x2="50%" y2="45%" stroke="#334155" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrow)" />
                  <line x1="75%" y1="25%" x2="50%" y2="78%" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow)" />
                  <line x1="15%" y1="60%" x2="50%" y2="78%" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrow)" />
                  <line x1="50%" y1="45%" x2="50%" y2="78%" stroke="#e11d48" strokeWidth="1.5" markerEnd="url(#arrow)" />
                </>
              )}
            </svg>

            {/* Interactive Graph Nodes */}
            {activeGraph.nodes.map((node, index) => {
              const isSelected = selectedNode?.id === node.id;
              
              // Define positioning map coordinates to space them beautifully
              const coords: Record<number, { top: string; left: string }> = {
                0: { top: "10%", left: "15%" },  // template
                1: { top: "12%", left: "68%" },  // success
                2: { top: "50%", left: "5%" },   // criterion
                3: { top: "35%", left: "48%" },  // clinical
                4: { top: "75%", left: "48%" },  // tech
                5: { top: "70%", left: "80%" },  // clinical-2
              };

              const pos = coords[index] || { top: "50%", left: "50%" };
              const cfg = nodeColors[node.type];

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`absolute z-10 p-2.5 rounded-xl border flex items-center gap-1.5 transition-all duration-300 cursor-pointer shadow-md ${pos.top} ${pos.left} transform -translate-x-1/2 -translate-y-1/2 ${
                    isSelected
                      ? "bg-slate-100 text-slate-950 border-white scale-110 ring-2 ring-teal-500"
                      : "bg-[#0b1329] border-slate-800 text-slate-300 hover:border-slate-500 hover:text-white"
                  }`}
                  style={{ top: pos.top, left: pos.left }}
                >
                  <span className="text-xs">{cfg.icon}</span>
                  <span className="text-[10px] whitespace-nowrap font-bold tracking-tight font-sans">{node.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[10px] text-center text-slate-500 font-sans italic border-t border-white/5 pt-2">
            *点击图谱中具体节点，可在右侧栏即时调阅其中包含的“RAG高分注入段落”、”盲审加权细节”、”合规要求约束”。
          </p>
        </div>

        {/* Right 1/4 Selected Node Details Sidebar */}
        <div className="lg:col-span-1">
          {selectedNode ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-black tracking-widest uppercase mb-1.5 ${
                  selectedNode.type === "template" ? "bg-purple-100 text-purple-800" :
                  selectedNode.type === "success" ? "bg-emerald-100 text-emerald-800" :
                  selectedNode.type === "criterion" ? "bg-amber-100 text-amber-800" :
                  selectedNode.type === "clinical" ? "bg-rose-100 text-rose-800" : "bg-blue-100 text-blue-800"
                }`}>
                  {selectedNode.type === "template" && "医院专属限制规则"}
                  {selectedNode.type === "success" && "历史成功范文知识源"}
                  {selectedNode.type === "criterion" && "专家盲合议评价标准"}
                  {selectedNode.type === "clinical" && "临床靶标对应病理"}
                  {selectedNode.type === "tech" && "算法工程化对齐要点"}
                </span>
                
                <h3 className="text-base font-bold text-slate-950 font-sans tracking-tight">
                  {selectedNode.label}
                </h3>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">节点属性描述 / 格式</span>
                <p className="text-slate-700 leading-relaxed font-sans">{selectedNode.desc}</p>
              </div>

              {selectedNode.exampleSnippet && (
                <div className="bg-emerald-50/50 p-3.5 border border-emerald-200 text-emerald-950 rounded-xl space-y-1.5 text-xs">
                  <span className="text-[10px] text-emerald-700 font-bold block uppercase">知识库RAG匹配高分句型引用</span>
                  <p className="text-slate-800 leading-relaxed font-mono italic">
                    "{selectedNode.exampleSnippet}"
                  </p>
                </div>
              )}

              {/* Action notice */}
              <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl flex gap-2">
                <Database className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-teal-800 leading-relaxed font-sans">
                  已编译进入核心模型底座。当您针对 <strong>{SPECIALTY_GRAPHS[selectedSpecialty].nodes[3].label}</strong> 申报生成时，以上节点数据会被自匹配并投递做背景扩增。
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center text-slate-400 italic text-xs">
              <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              请在左侧点击任意一图谱节点查看属性
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
