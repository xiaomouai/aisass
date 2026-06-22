import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Send, 
  Cpu, 
  Layers, 
  BookmarkCheck, 
  Sliders, 
  RefreshCw, 
  Trash2, 
  Plus, 
  Copy, 
  Check, 
  Flame,
  Search,
  MessageSquare,
  Compass
} from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
  time: string;
}

interface ChatThread {
  id: string;
  title: string;
  abstract: string;
  messages: ChatMessage[];
}

export default function ChatSandboxView() {
  // Mock historical ChatGPT search threads for clinical context
  const INITIAL_THREADS: ChatThread[] = [
    {
      id: "thread-1",
      title: "早期小肝癌原位MVI造影血液灌注模拟",
      abstract: "探讨不同对比剂浓度在延迟排空期（门脉期23-28秒）在贴近结节外部边界上流体剪切阻纳动力模型构建方案...",
      messages: [
        {
          role: "user",
          text: "如何定量评估造影剂排空延迟在MVI（微血管侵犯）预测中的物理重要性？",
          time: "10:15"
        },
        {
          role: "model",
          text: `⚕️ **基于病理及流体力学模型的专家解答**：
          
造影剂延迟排空（Wash-out）在常规小肝癌（Single HCC ≤ 3cm）中经常表现不典型。MVI的发生本质是恶性肿瘤细胞穿透微静脉内皮，随之发生局部的血液动力学微静脉瘤栓压。要想评估这一效应：

1. **局部梯度量化**：我们需要设定一圈以肿瘤边界（外源周缘1-3mm处）的等高阻抗三维环，重点采集该环在造影对比各期相的**时变CT强化差值（ΔHU）**。
2. **血液灌流解耦**：利用注意力卷积网络（Attention D-CNN），对比动脉极早期灌注血氧饱满度与门脉期微弱血液滞留之差。
3. **病理标定**：将该HU衰减梯度的拓扑突变率与HE蜡块连续切片中的受累叶静脉物理空间分布直接对准。

推荐在申报书“一、立项依据”或“三、研究方案设计”中采用此逻辑框架。`,
          time: "10:16"
        }
      ]
    },
    {
      id: "thread-2",
      title: "多级注意力结合局部形变刚性图像配准配准算法",
      abstract: "解决临床动态呼吸和重度肝硬化本底导致的对比增强CT多期相错位和运动伪影...",
      messages: [
        {
          role: "user",
          text: "针对呼吸带来的CT期相错位，采用何种刚弹性配准算法最具国自然青年基金项目说服力？",
          time: "09:30"
        },
        {
          role: "model",
          text: `⚕️ **算法学专家推荐方案**：
          
常规刚性配准（如单纯旋转平移）难以纠正由于呼吸产生的肝脏实质挤压和三维各向异性非线性形变。为了在申请书中向评委展现卓越的技术路线高度，建议使用：

1. **SyN（Symmetric Normalization，对称非线性矢量位移场空间配准）** 算法作为基础。它能够保证正向和逆向位移映射的拓扑一致性，避免影像配准中的撕裂和假影。
2. **多级注意力引导（AM-Net）**：引入注意力图自动定位肝包膜、门脉分叉处等刚性解剖标志物，为其分配高阶形变惩罚因子，进而抑制重度肝硬化结节本底产生的漂移混淆。
3. **质控验证**：通过计算配准前后的**局部相互信息量（Normalized Mutual Information, NMI）**以及边界重合率（Dice Coefficient）来论证本课题方法学的严谨度（ROA-AUC提升可达15-18%）。`,
          time: "09:32"
        }
      ]
    },
    {
      id: "thread-3",
      title: "胰腺癌微环境中基底膜基因表达拓扑挖掘",
      abstract: "建立肿瘤边缘空间立体靶点表达率与浸润深度回归计算分析...",
      messages: [
        {
          role: "user",
          text: "如何挖掘基底膜浸润深度与其基因转录组的对应模型？",
          time: "昨日"
        },
        {
          role: "model",
          text: `⚕️ **前沿生信解算回复**：
          
胰腺癌微环境极其致密，被称为“荒漠样”基质。要想建立浸润深度与单细胞/空间转录组表达的多模态对应模型，常规常规 Bulk-seq 根本无法支持，应按以下策略：

1. **空间单细胞双向比对 (Spatial Transcriptomics)**：结合空间原位测序（如 Visium）提取肿瘤上皮到黏连微环境基质的微米级分子指纹。
2. **距离函数约束**：定义像素点至最近基底膜结构缺陷处的欧氏距离模型，并将每点的高维基因表达富集评分作为距离响应的回归边界。
3. **核心佐证基因**：重点锚定 COL4A1、LAMA3 及 MMP9 等基质胶降解标志因子的浸润趋势表达谱。`,
          time: "昨日"
        }
      ]
    }
  ];

  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>("thread-1");
  const [chatInput, setChatInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModel, setSelectedModel] = useState<"flash" | "pro-medical">("pro-medical");

  const activeThread = threads.find(t => t.id === activeThreadId) || threads[0];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread.messages, isGenerating]);

  // Create a brand new Thread (mimicking ChatGPT's 'New Chat' button)
  const handleNewChat = (isWorkflow: boolean = false) => {
    const newThread: ChatThread = {
      id: "thread-" + Math.random().toString(36).substring(2, 9),
      title: isWorkflow ? "科研智能申报工作流" : "新开立学术探讨主题 " + (threads.length + 1),
      abstract: isWorkflow ? "临床问题 -> 导出提交的智能科研辅助..." : "即时学术提问及高水平科研灵感交流...",
      messages: [
        {
          role: "model",
          text: isWorkflow ? "👋 开启科研智能申报工作流。第一步：临床问题。请输入您的临床问题。" : "👋 您好！学术新灵感聊天室已成功建立。\n\n请问您当前有什么课题痛点、神经网络算法或者临床伦理设计需要我共同参与讨论的吗？请在下方描述，我会为您提供最高标准医学水平的立项综述支撑！",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]
    };
    setThreads([newThread, ...threads]);
    setActiveThreadId(newThread.id);
    if (isWorkflow) {
        setWorkflowStep(0);
    } else {
        setWorkflowStep(-1);
    }
  };

  // Workflow state
  const [workflowStep, setWorkflowStep] = useState<number>(-1); // -1: free, 0-6: workflow
  const WORKFLOW_STEPS = [
    { id: 0, name: "临床问题", prompt: "请输入您的临床问题。" },
    { id: 1, name: "科研问题转化", prompt: "请输入您的科研问题转化设想。" },
    { id: 2, name: "文献调研", prompt: "请输入您的文献调研要求。" },
    { id: 3, name: "创新点提炼", prompt: "请输入您的创新点提炼设想。" },
    { id: 4, name: "基金申请书生成", prompt: "确认生成基金申请书？" },
    { id: 5, name: "专家评审", prompt: "提交进入专家评审流程？" },
    { id: 6, name: "导出提交", prompt: "导出并提交申请书？" }
  ];

  // Submit chat query to backend /api/gemini/chat with general mock project constraints
  const handleSendQuery = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim() || isGenerating) return;

    if (!presetText) {
      setChatInput("");
    }

    const newMessage: ChatMessage = {
      role: "user",
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    // Append to active thread messages local state
    const updatedMessages = [...activeThread.messages, newMessage];
    
    // Auto rename thread if it was default
    let newTitle = activeThread.title;
    if (activeThread.title.startsWith("新开立学术探讨主题") || activeThread.title === "科研智能申报工作流") {
      newTitle = textToSend.substring(0, 18) + "...";
    }

    const updatedThreads = threads.map(t => {
      if (t.id === activeThreadId) {
        return {
          ...t,
          title: newTitle,
          abstract: textToSend.substring(0, 50) + "...",
          messages: updatedMessages
        };
      }
      return t;
    });

    setThreads(updatedThreads);
    setIsGenerating(true);

    // Workflow state progression
    let nextStep = workflowStep;
    if (workflowStep >= 0 && workflowStep < WORKFLOW_STEPS.length - 1) {
        nextStep = workflowStep + 1;
    }

    try {
      // Proxy request to backend chat
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: updatedMessages.slice(-6).map(m => ({ role: m.role, text: m.text })),
          activeSection: workflowStep >= 0 ? WORKFLOW_STEPS[workflowStep].name : "general_playground",
          activeSectionLabel: "AI 学术沙盒",
          activeSectionText: workflowStep >= 0 ? `当前处于流程：${WORKFLOW_STEPS[workflowStep].name}` : "医师学术沙盒探讨：未绑定特定申报章节。",
          projectContext: {
            selectedTitle: newTitle,
            diseaseName: "多模态临床重大课题",
            clinicalProblem: workflowStep >= 0 ? textToSend : "待研讨解吸的高阻抗临床及算法痛点",
            selectedScientificProblem: "探明异质性临床影像与特征降维关联的深度物理生信模型机制",
            selectedInnovation: "基于前沿交叉多尺度人工智能的临床精准诊疗应用"
          }
        })
      });

      if (!response.ok) {
        throw new Error("模型反馈接口失效。");
      }

      const data = await response.json();
      const aiResponse: ChatMessage = {
        role: "model",
        text: workflowStep >= 0 
            ? `${data.reply}\n\n[流程提示] 下一步：${WORKFLOW_STEPS[nextStep].name}。${WORKFLOW_STEPS[nextStep].prompt}`
            : data.reply || "模型返回了空段落。",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setThreads(prevThreads => prevThreads.map(t => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            messages: [...updatedMessages, aiResponse]
          };
        }
        return t;
      }));
      setWorkflowStep(nextStep);
    } catch (err: any) {
      console.error(err);
      const errResponse: ChatMessage = {
        role: "model",
        text: `❌ 反馈服务时延或发生错误：${err.message || "请求服务器发生抖动，请刷新后重试。"}`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setThreads(prevThreads => prevThreads.map(t => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            messages: [...updatedMessages, errResponse]
          };
        }
        return t;
      }));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDeleteThread = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (threads.length <= 1) {
      alert("请保留至少一个灵感研究主题！");
      return;
    }
    const filtered = threads.filter(t => t.id !== idToDelete);
    setThreads(filtered);
    if (activeThreadId === idToDelete) {
      setActiveThreadId(filtered[0].id);
    }
  };

  // Preset Brainstorm prompts
  const SANDBOX_PRESETS = [
    {
      label: "🧠 评析影像刚弹性位移校正算法",
      prompt: "详细评析在多期相对比增强CT或MRI中，呼吸产生的非线性切片剪切变形位移，通常需要引入哪些高保真的位移约束损失函数来确保图像空间像素对齐精度？"
    },
    {
      label: "🧬 列抗3项肿瘤异质分型方案",
      prompt: "我想写一篇国自然青年项目，关于早期微小实体肿瘤的侵犯异质性。请为我提供3个具有明显学术高级感的课题选题切入面，要求突出免疫微环境和影像解耦合的双向映射关系。"
    },
    {
      label: "📈 推荐病生理前沿高分文献支撑",
      prompt: "推荐3篇发表于近年《Radiology》或《Nature Medicine》上、有关肝脏肿瘤或恶性实体占位微血管受累（MVI）的核心病生理机制及深度影像提取的权威学术文献，并给出标准的著录格式。"
    },
    {
      label: "🔮 拟定一份国家青年项目申报摘要",
      prompt: "请为我模拟草拟一份400字的国家自然科研基金青年项目学术摘要（题目为：融合深度对比解耦合迁移网络和微米级病理HE蜡块原位比对的多期相影像定量评估），结构包含：临床痛点 - 关键方法 - 核心假说 - 预期临床意义。"
    }
  ];

  // Search filtered threads
  const filteredThreads = threads.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.abstract.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6" id="chat-sandbox-container">
      
      {/* Visual Welcome Banner */}
      <div className="mb-6 bg-radial from-slate-900 via-slate-850 to-slate-950 p-6 rounded-3xl text-white border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 text-[10px] font-bold border border-teal-500/20 mb-2 uppercase select-none tracking-wider font-mono">
            💡 Clinical Research Sandbox
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-sans text-slate-100 flex items-center gap-1.5">
            AI 临床科研学术灵感舱
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mt-1 font-sans font-medium">
            在这里您可以就**任意医学假说、图像分割对平、空间单细胞测序、机器学习融合病理**等学术交叉难题对 AI 导师发起无限制提问。模拟 ChatGPT 流式研讨，深度提取高增益的中标申报逻辑。
          </p>
        </div>
        
        {/* Model select panel */}
        <div className="flex flex-col gap-1.5 bg-slate-900 p-3 rounded-2xl border border-slate-800 flex-shrink-0">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">运行引擎状态:</span>
          <div className="flex bg-slate-850 p-1 rounded-xl border border-slate-750">
            <button 
              type="button" 
              onClick={() => setSelectedModel("flash")}
              className={`px-3 py-1 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                selectedModel === "flash" ? "bg-teal-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              ⚡ Gemini 3.5 Flash
            </button>
            <button 
              type="button" 
              onClick={() => setSelectedModel("pro-medical")}
              className={`px-3 py-1 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                selectedModel === "pro-medical" ? "bg-teal-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              🧠 Pro 专家模型
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: CHAT HISTORY THREADS LIST (ChatGPT style) */}
        <div className="lg:col-span-3 bg-slate-900 text-slate-100 rounded-3xl p-4 flex flex-col shadow-xl border border-slate-850 h-[680px]">
          
          {/* New Chat Buttons */}
          <div className="flex gap-2 mb-4">
              <button
                onClick={() => handleNewChat(false)}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg border border-slate-700"
              >
                <Plus className="w-4 h-4 text-white" />
                <span>自由对话</span>
              </button>
              <button
                onClick={() => handleNewChat(true)}
                className="flex-1 py-3 bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white text-xs font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg border border-teal-600"
              >
                <Plus className="w-4 h-4 text-white" />
                <span>申报工作流</span>
              </button>
          </div>

          {/* Search bar inside Sidebar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="搜索历史研讨主题..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-850 pl-8 pr-3 py-1.5 border border-slate-800 rounded-xl text-[10px] text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-teal-500 font-sans"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 scrollbar-none pr-1">
            {filteredThreads.map((thread) => {
              const isActive = thread.id === activeThreadId;
              return (
                <div
                  key={thread.id}
                  onClick={() => setActiveThreadId(thread.id)}
                  className={`p-3 rounded-2xl text-left transition-all cursor-pointer relative group flex items-start justify-between border ${
                    isActive 
                      ? "bg-slate-800 border-teal-500/50 text-white" 
                      : "bg-transparent border-transparent text-slate-400 hover:bg-slate-850 hover:text-slate-200"
                  }`}
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <h4 className="text-xs font-bold truncate flex items-center gap-1.5">
                      <MessageSquare className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-teal-400 animate-pulse" : "text-slate-500"}`} />
                      <span className="truncate">{thread.title}</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 truncate mt-1 leading-normal">
                      {thread.abstract}
                    </p>
                  </div>

                  <button
                    onClick={(e) => handleDeleteThread(thread.id, e)}
                    className="text-slate-650 hover:text-red-500 transition-colors p-1 rounded opacity-0 group-hover:opacity-100 self-center cursor-pointer"
                    title="删除该主题"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
            
            {filteredThreads.length === 0 && (
              <div className="text-center py-12 text-slate-500 text-xs">
                没有找到匹配的历史主题。
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[9px] text-slate-500 text-center font-mono select-none uppercase tracking-wider">
            ⚡ Offline state logged safely
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE CHAT SCREEN ENVIRONMENT */}
        <div className="lg:col-span-9 bg-white border border-slate-250 rounded-3xl shadow-xl flex flex-col h-[680px]">
          
          {/* Active Thread Bar header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-extrabold text-slate-900 font-sans truncate flex items-center gap-1.5">
                <BookmarkCheck className="w-4 h-4 text-teal-600 flex-shrink-0 animate-bounce" />
                <span>研讨主题：{activeThread.title}</span>
              </h3>
              <p className="text-[10px] text-slate-400 truncate mt-0.5 leading-normal font-sans">
                历史会话摘要：{activeThread.abstract}
              </p>
            </div>
          </div>

          {/* Preset Queries grid floating on top of blank chats */}
          {activeThread.messages.length <= 1 && (
            <div className="bg-teal-50/20 border-b border-teal-100 p-4 animate-fade-in">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-teal-950 mb-2.5">
                <Compass className="w-3.5 h-3.5 text-teal-600 animate-spin" />
                <span>AI 学术舱为您推荐的核心医学灵感方向：</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {SANDBOX_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendQuery(p.prompt)}
                    className="p-2.5 bg-white border border-slate-200/80 hover:border-teal-300 text-slate-750 hover:bg-teal-50 transition-all rounded-xl text-left text-[10.5px] font-medium leading-relaxed shadow-3xs cursor-pointer truncate"
                    title={p.prompt}
                  >
                    <span className="font-bold text-teal-800 block mb-0.5 select-none">{p.label}</span>
                    <span className="text-slate-500 text-[10px] truncate block">{p.prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages stream viewport list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50/20 scrollbar-none">
            {activeThread.messages.map((msg, index) => {
              const isUser = msg.role === "user";
              return (
                <div 
                  key={index} 
                  className={`flex gap-3 w-full max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  {/* Message role Avatar */}
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    isUser ? "bg-slate-700 text-white" : "bg-teal-600 text-white shadow-md animate-pulse"
                  }`}>
                    {isUser ? "医" : "导"}
                  </div>

                  <div className="space-y-1 text-left min-w-0">
                    <div className="flex items-center justify-start gap-2">
                      <span className="text-[9px] font-extrabold text-slate-400 font-mono">
                        {isUser ? "我的灵感提问" : "国自然评审专家组导师"}
                      </span>
                      <span className="text-[9px] text-slate-350 font-mono">{msg.time}</span>
                    </div>

                    <div className={`p-4 rounded-3xl text-xs leading-relaxed border relative shadow-3xs ${
                      isUser 
                        ? "bg-slate-800 text-slate-100 border-slate-700 font-sans" 
                        : "bg-white text-slate-800 border-slate-200/85"
                    }`}>
                      <p className="whitespace-pre-wrap font-sans font-medium break-words leading-relaxed">
                        {msg.text}
                      </p>

                      {/* Copier & actions bar */}
                      {!isUser && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
                          <span className="text-[9px] text-slate-400 font-mono italic">
                            💡 按需选择复制填入您的专项申请正本中
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.text, index)}
                            className="px-2.5 py-1 text-[9.5px] font-bold border border-slate-200 hover:border-teal-300 text-slate-700 hover:bg-teal-50 hover:text-teal-900 rounded-lg transition-all cursor-pointer inline-flex items-center gap-1 bg-white"
                          >
                            {copiedIndex === index ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-500" />
                                <span className="text-emerald-600">已复制!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>复制大段范文</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Simulated Live Generation Loader */}
            {isGenerating && (
              <div className="flex gap-3 w-full max-w-[80%] mr-auto animate-pulse">
                <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-600 font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                  导
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-start gap-1">
                    <span className="text-[9px] font-bold text-slate-400">专家指导组正在打字解题...</span>
                  </div>
                  <div className="p-3.5 bg-white border border-teal-100 rounded-3xl flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 text-teal-600 animate-spin" />
                    <span className="text-xs text-slate-500 font-medium">寻找最佳配准度、血液动力比重文献论据，整理高密集二创方案...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User message input console box */}
          <div className="p-4 bg-slate-50 border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuery();
              }}
              className="flex gap-2 bg-white p-1 rounded-2xl border border-slate-250 hover:border-slate-350 focus-within:border-teal-500 shadow-sm"
            >
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="在此键入您的任何临床学术难题或方法设想，我将以最挑剔审稿专家口吻为您论述（支持 shift + enter 换行）..."
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendQuery();
                  }
                }}
                className="w-full pl-3 pr-2 py-2 focus:outline-none text-xs text-slate-800 placeholder-slate-420 resize-none h-12 leading-relaxed font-sans"
              />
              <button
                type="submit"
                disabled={isGenerating || !chatInput.trim()}
                className="w-11 h-11 self-center bg-teal-650 disabled:bg-slate-200 hover:bg-teal-600 disabled:text-slate-400 text-white rounded-xl transition-all flex items-center justify-center cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-2 text-[8.5px] text-slate-450 text-center uppercase tracking-widest font-mono">
              ⚡ Antigravity Real-Time LLM Sandbox Sandbox | Multi-turn memory synchronized
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
