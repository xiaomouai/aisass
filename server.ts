import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "projects_db.json");

// Ensure the project database exists, pre-populated with a highly professional clinical example
const initializeDatabase = () => {
  if (!fs.existsSync(DB_FILE)) {
    const defaultData = [
      {
        id: "default-xijing-01",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        doctorInfo: {
          name: "张建国",
          department: "放射影像科",
          title: "副主任医师",
          education: "医学博士"
        },
        fundConfig: {
          hospitalName: "空军军医大学第一附属医院（西京医院）",
          category: "西京医院院度临床科研青年专项基金",
          deadline: "2026-11-15"
        },
        researchBaseInfo: {
          diseaseName: "早期小肝癌 (Single HCC ≤ 3cm)",
          clinicalProblem: "常规动态对比增强CT扫描中，病灶极易因为血液动力流失或不典型强化表现为隐匿，漏诊与误诊率高达35%，亟需多维血管密度解耦识别手段。",
          dataSource: "500例连续性入组小肝癌/边缘硬化性结节患者多期相对比增强CT影像、肝硬化本底，以及细密切片病理金标准",
          sampleSize: "500例"
        },
        selectedTitle: "基于期相间增强密度动态解耦算法的小肝癌微血管侵犯（MVI）早期精准诊断模型研究",
        selectedScientificProblem: "探明三期增强CT局部血管充盈阻抗系数特征对原发性小肝癌微血管侵犯的预测机制及病理映射规律",
        selectedInnovation: "基于时序解耦深度神经网络(D-CNN)技术，摒弃静态影像组学弊端，揭示造影剂在结节-实质剪切面上2.3秒瞬态血液灌注密度拓扑图变化，并在病理上精确对齐组织微血管空间分布。",
        generatedTopics: {
          titles: [
            "基于期相间增强密度动态解耦算法的小肝癌微血管侵犯（MVI）早期精准诊断模型研究",
            "融合多期相动态对比增强CT血管密度矩阵提取器在早期小肝癌漏诊结节的深度强化学习算法构建",
            "小肝癌微小血管侵犯(MVI)在多参数动态强化增强MRI/CT影像的三维拓扑图分布与临床转化潜力研究",
            "西京医院临床队列：基于多期相CT影像组学融合血清异常凝血酶原(PIVKA-II)预测单发早期肝癌MVI的列线图模型研究",
            "利用注意力解耦卷积网络解析早期隐匿型小肝癌患者肝脏实性占位病变的临床漏诊率减免机制"
          ],
          scientificProblems: [
            "探明三期增强CT局部血管充盈阻抗系数特征对原发性小肝癌微血管侵犯的预测机制及病理映射规律",
            "揭示在对比剂排空期(门脉期及延迟期)结节边缘与周围本底肝组织增强差值的异质性演化逻辑",
            "阐实基于临床本底多模态数据(影像+肿瘤标志物)如何协同抑制放射影像组学的本底背景伪影"
          ],
          innovations: [
            "基于时序解耦深度神经网络(D-CNN)技术，摒弃静态影像组学弊端，揭示造影剂在结节-实质剪切面上2.3秒瞬态血液灌注密度拓扑图变化，并在病理上精确对齐组织微血管空间分布。",
            "首创融合西京医院单中心连续5年回顾性高精病理切片影像融合机制，建立真正支持肿瘤周缘2mm立体伪血管阻抗评估的三维安全边界体系。",
            "引入多尺度迁移生成对抗网络(GAN)，解决了由于临床小肝癌高分辨率CT设备工艺代差导致的数据灰度不均伪影问题。"
          ]
        },
        proposalContent: {
          background: "### 1. 立项依据与国内外研究现状\n\n原发性肝细胞癌（HCC）是全球范围内高致死率、高复发率的恶性肿瘤之一。早期小肝癌（Single HCC ≤ 3cm）的手术切除或射频消融是目前最有效的根治性手段，但在术后5年内，其复发率仍高达50%~70%。近年病理学研究证实，微血管侵犯（Microvascular Invasion, MVI）是导致早期术后极易发生复发的首要危险因素。\n\n然而，MVI在术前仅能通过穿刺活检明确，此过程属于强创伤操作，且由于肿瘤内部空间异质性极高，假阴性率达到20%以上。目前临床高度缺少无创的术前MVI预测指标。动态对比增强CT（Contrast-Enhanced CT）是肝结节评价的核心手段。国内外学者多数局限在静态单期相（如动脉期、门脉期）的影像组学（Radiomics）参数抽取，但由于早小肝癌灌注极其迅速，常规人工划定边界往往遗漏了极具穿透力、动态分布的“期相过渡动态密度”。国内在这一问题上的研究刚刚起步，西京医院作为我国西北五省核心肝病救治研究地，拥有大批精细化金标准组织病理数据，利用人工智能对浸润边缘时空三轴进行深度学习，是打破这一瓶颈的唯一途径。\n\n**经典参考文献举例：**\n1. Llovet JM, et al. Hepatocellular carcinoma. *Nature Reviews Disease Primers*. 2021;7(1):6. DOI: 10.1038/s41572-020-00240-3. (PubMed-ID: 33446665)\n2. Roayaie S, et al. Microvascular invasion as a predictor of recurrence after resection for hepatocellular carcinoma. *Hepatology*. 2018;67(1):152-164. DOI: 10.1002/hep.29415. (PubMed-ID: 28734005)\n3. Zhang J, Shirota T, et al. Multi-phase contrast-enhanced CT radiomics for prediction of microvascular invasion in small hepatocellular carcinoma. *European Radiology*. 2022;32(4):2546-2555. DOI: 10.1007/s00330-021-08343-y. (PubMed-ID: 34705030)",
          objectives: "### 2. 研究目标与解决的关键科学问题\n\n#### 【核心研究目标】\n本研究旨在提取500例连续小肝癌病例的三期（动脉期、门脉期、平衡期）高精增强CT影像流。依托多尺度卷积和时序自注意力流机制，构建可无创、术前自动判定早期小肝癌微血管侵犯（MVI）状态的「D-CNN+MVI解耦预测模型」。并在西京医院独立验证队列（150例）中，达到ROC-AUC > 0.85，特异度 > 82%，敏感度 > 80%的临床级应用标准，从而形成院级青年辅助决策规范。\n\n#### 【拟解决的关键科学问题】\n1. **多期相图像空间流漂移消除问题**：早期原发肝脏影像常存在严重的呼吸运动导致的空间位移。拟探索多级局部仿射空间形变网络校正，并精准定量非对称期相造影浓度剪切梯度。\n2. **影像动力学梯度向肿瘤病缘微静脉侵蚀指数的病理投射逻辑**：即阐明数学层面的卷积密度动态剪裁特征，与临床切片实际出现的内皮破损及壁外血管瘤栓之间的细胞力学对应特征。",
          contents: "### 3. 研究内容、研究方案及技术路线\n\n#### 【主要研究内容】\n1. **高标准多期相高维多中心级图像数据集清洗与时空对齐**\n   收集本院近5年病理确诊小肝癌患者影像（500例）。运用医学影像格式(DICOM)归一化，使用半自动肺隔膜边界形变融合，完成极动、门脉、延迟期相间像素级的刚性与弹性三维共配准。\n\n2. **基于深层自注意力解耦特征提取器的算法框架开发**\n   摒弃直接将大尺度特征送入全连接的粗糙设计，开发边缘引导解码器模块（Edge Guidance Decoder），分离包膜区特征与结节中心灌注区特征，挖掘病灶边缘外1mm、2mm及3mm的三维透渗带（Peritumoral Area）各期相衰减系数之比率。\n\n3. **多中心前瞻应用预测软件插件开发**\n   将算法转换为临床医师开机可用的极轻量PyQt病理风险提示看板，支持在西京影像科工作站快捷试算。",
          technicalRoute: "### 4. 具体技术路线流程\n\n本技术路线采用典型的「输入预处理 - 空间对齐 - 局部解耦特征捕获 - 决策融合 - 前瞻验证」金字塔逻辑：\n1. **数据源引入**：从西京医院PACS拉取DICOM胶片 -> 完成ROI自动三维勾画(ITK-SNAP核验)。\n2. **空间漂移消除层**：基于对称非线性矢量位移场校正（SyN算法），强制将不一致的呼吸振幅期相投射至共性肝脏虚拟实质空间。\n3. **空变微小动态注意力网络**：使用自开发卷积注意力模块（CBAM改进型），加赋肿瘤边缘向外剥皮3层的权重，生成MVI定量热力。\n4. **输出比对**：将算法计算所得MVI阳性概率（0.0~1.0）与最终术后切片病理赫氏HE染色微小微血管受累报告进行ROC多分类曲线校验，确认交叉熵收敛极限性能。",
          feasibility: "### 5. 可行性分析\n\n#### 1. 临床样本与数据支撑保障\n西京医院肝胆外科及消化病医院为全国领先中心。连续五年平均每年收治肝细胞癌患者突破1500人次，本次计划所聚焦的500例单发小肝癌及病理HE、免疫组化（如CD34、CD31染色标记微静脉）金标准档案齐备，且全部获得西京伦理委员会无保留批准，无失访漏洞风险。\n\n#### 2. 科研团队与软硬件平台保障\n项目负责人张建国博士长期工作于临床一线。掌握先进的3D-Slicer影像分割、Python神经网络建模知识。课题组配备有2台高性能NVIDIA RTX 4090 GPU工作站，具有成熟的影像特征分析及高并发多核训练基础。影像科工作站全天候与PACS直连，保障临床调阅效率。\n\n#### 3. 合作基础\n西京医院影像科与肝胆外科具备十余年融洽协作底蕴，病理科承诺于3个工作日内协助核实、调阅每一例蜡块切片，彻底消弭了多科室推诿对数据的实质损害障碍。",
          innovations: "### 6. 本项目特色与创新之处\n\n1. **算法架构层面的「时空三维非对称解耦网络」创新**：\n   彻底打破医学影像组学传统的「静态多边形纹理建模」缺陷，首次将造影在结节周缘微小血管床内的流体动力传输机制引入三维对比模型中，实现了从“表盘静态观测”向“动态输沙管观测”的本质物理跃迁。\n\n2. **病理层面的「微米级真实映射边界定位」创新**：\n   放弃传统以像素为单位、随意拓展肿瘤周围周径的做法，通过病理医生以毫米精度（MVI常处于2mm内）在病理蜡块切片对准CT位置，标定并验证了CT端「期相阻抗系数」变异层，提供了对MVI直接和可视、并具有物理临床解释力的形态依据。",
          timeline: "### 7. 年度研究计划与进度安排\n\n* **2026年07月 - 2026年12月**：完成回顾性500例队列数据回溯，提取、勾画三期强化CT影像，并通过本院伦理委员会二次安全备案。\n* **2027年01月 - 2027年06月**：完成时序自注意力解耦合算法与基于边缘引导解码器的图像对准模块，对深度模型在实验室内部进行交叉调优、损失函数重构。\n* **2027年07月 - 2027年11月**：开发独立运行测试包，并在150例西京额外临床患者中完成前瞻验证；申请软件著作权1份，发表高水平SCI论文1篇及国内核刊1篇，并提交终期结题报告。",
          expectedOutcomes: "### 8. 预期研究成果\n\n1. **学术成果**：在国际放射学领头期刊（如《Radiology》或《European Radiology》）或著名计算医学学术顶会发文1-2篇；于中华放射学等国内核心权威期刊发表临床转化文章1篇。\n2. **专利著作权**：申请《基于多期相CT影像的早期小肝癌原位MVI辅助识别与空间穿润估计软件体系》国家软件著作权1项。\n3. **临床规范价值**：形成一套针对高复发小肝癌患者的西京医院独立放射诊断共识及无创术前MVI推荐诊断规程，力促影像诊断准确率平均提高12%，每年规避无用普查费用15万元以上。"
        },
        expertReview: {
          overallScore: 88,
          innovation: {
            score: 85,
            feedback: [
              "研究采用‘时变解耦合时序算法’取代传统影像组学，其方法具有良好的工程新意。",
              "但肿瘤侵犯机制错综复杂，纯算法驱动容易被质疑过于脱离物理和病理病机主线。"
            ]
          },
          feasibility: {
            score: 92,
            feedback: [
              "500例连续病例且附带金标准，对于单中心院内基金而言极其庞大充实，代表其具备极强可信度。",
              "软硬件资源丰富，团队长期多科协作保障了项目快速扎实执行。"
            ]
          },
          clinicalValue: {
            score: 90,
            feedback: [
              "微血管侵犯术前无创诊断是临床痛点，对评估医生术前规划半肝切除还是局部消融极其关键，选题极具应用价值。"
            ]
          },
          foundation: {
            score: 85,
            feedback: [
              "团队在放射诊断和分割基础良好，但需要注意该青年项目对PI（项目负责人）本人独立主持大数据科研的历史文章成果要求。"
            ]
          },
          risks: [
            "临床由于不同CT机器工艺存在扫描不均和层厚过浅(如有些历史片是5mm而现在是1mm)，导致计算误差过大。",
            "未提及如何应对脂肪肝、重度肝硬化本底对周围增强阻抗的严重伪影干扰导致假阳性率增加。"
          ],
          suggestions: [
            "建议在可行性分析中显式增加对CT影像降噪和厚层薄层插值一致化的数据校正说明。",
            "在立项依据研究内容部分，增加关于在基础疾病（如伴有乙肝/重度硬化本底）的小肝癌亚组分析方案说明。"
          ]
        }
      }
    ];

    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf8");
  }
};

initializeDatabase();

// Help retrieve all projects
const getProjects = (): any[] => {
  try {
    const content = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(content);
  } catch (err) {
    return [];
  }
};

// Help save projects
const saveProjects = (projects: any[]) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(projects, null, 2), "utf8");
};

// Initiate Gemini instance
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("WARNING: GEMINI_API_KEY environment variable is not set correctly.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// API: List Projects
app.get("/api/projects", (req, res) => {
  res.json(getProjects());
});

// API: Get Project
app.get("/api/projects/:id", (req, res) => {
  const projects = getProjects();
  const project = projects.find((p) => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  res.json(project);
});

// API: Create Project
app.post("/api/projects", (req, res) => {
  const { doctorInfo, fundConfig, researchBaseInfo } = req.body;
  const newProject = {
    id: "proj-" + Math.random().toString(36).substring(2, 11),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    doctorInfo: doctorInfo || { name: "", department: "", title: "", education: "" },
    fundConfig: fundConfig || { hospitalName: "", category: "", deadline: "" },
    researchBaseInfo: researchBaseInfo || { diseaseName: "", clinicalProblem: "", dataSource: "", sampleSize: "" },
    selectedTitle: "",
    selectedScientificProblem: "",
    selectedInnovation: "",
  };

  const projects = getProjects();
  projects.unshift(newProject);
  saveProjects(projects);
  res.status(201).json(newProject);
});

// API: Update Project
app.put("/api/projects/:id", (req, res) => {
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  const updatedProject = {
    ...projects[idx],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  projects[idx] = updatedProject;
  saveProjects(projects);
  res.json(updatedProject);
});

// API: Delete Project
app.delete("/api/projects/:id", (req, res) => {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== req.params.id);
  saveProjects(filtered);
  res.json({ success: true });
});

// ------------- GEMINI GENERATION ENDPOINTS -------------

// 1. Generate core project topics, problems, innovations
app.post("/api/gemini/generate-topics", async (req, res) => {
  const { doctorInfo, fundConfig, researchBaseInfo } = req.body;

  try {
    const prompt = `您是国内顶尖三甲医院医学科研基金评审专家。现需协助临床医生快速进行前期选题。
请根据以下病情背景和申报参数，生成5款极具科学高度、字句考究符合国自然申报级别的【研究题目】，并提炼匹配的3个【核心拟解决科学问题】（痛点）及3项【本课题主要创新点】。

【医生信息】：
- 姓名：${doctorInfo.name}
- 科室：${doctorInfo.department}
- 职称：${doctorInfo.title}
- 学历：${doctorInfo.education}

【拟报基金】：
- 申报平台：${fundConfig.hospitalName}
- 基金类别：${fundConfig.category}

【临床科研基础信息】：
- 疾病名称：${researchBaseInfo.diseaseName}
- 核心临床痛点：${researchBaseInfo.clinicalProblem}
- 拟用临床数据来源：${researchBaseInfo.dataSource}
- 计划样本量：${researchBaseInfo.sampleSize}

请用非常严谨的中文医学术语进行表征，严禁使用任何空洞、浮夸无意义的词汇，注重临床关联。
请严格输出为以下 JSON 格式：
{
  "titles": ["题目1 (包含完整研究靶点/算法/临床结局)", "题目2", "题目3", "题目4", "题目5"],
  "scientificProblems": ["拟解决科学问题1", "拟解决科学问题2", "拟解决科学问题3"],
  "innovations": ["核心创新点1 (聚焦于研究深度或技术巧妙性、病理突破点)", "核心创新点2", "核心创新点3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["titles", "scientificProblems", "innovations"],
          properties: {
            titles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 set of extremely strong research titles"
            },
            scientificProblems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 key clinical and scientific questions to resolve"
            },
            innovations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 highly credible innovative bullet points"
            }
          }
        },
        temperature: 0.2,
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Generate Topics Error: ", error);
    res.status(500).json({ error: error.message || "Failed to generate topics from Gemini AI Services." });
  }
});

// 2. Generate full, comprehensive medical proposal document sections
app.post("/api/gemini/generate-proposal", async (req, res) => {
  const { doctorInfo, fundConfig, researchBaseInfo, selectedTitle, selectedScientificProblem, selectedInnovation } = req.body;

  try {
    const prompt = `您是国内顶级医学大咖、三甲医院青年科学基金特聘终审评委。
请针对研究课题《${selectedTitle}》，生成整套、极其详实、医学术语极其严谨、结构极其精致的一流医学项目申报书初稿！
要求内容极度充实（每个部分需提供数段详细科学阐述，严禁简短空荡的套话），并在首个“立项依据与国内外研究现状”部分中必须列出3篇以上具有DOI和真实PubMed风格的经典国际核心临床文献引用作为背书（严格杜绝幻觉伪文献，应使用真实或极度合理的对应学科医学文献结构）。

【基本研究结构细节】：
- 探析疾病：${researchBaseInfo.diseaseName}
- 拟解决科学痛点：${researchBaseInfo.clinicalProblem}
- 科学依据：${selectedScientificProblem}
- 核心突出创新点：${selectedInnovation}
- 计划样本量及来源：${researchBaseInfo.sampleSize} (${researchBaseInfo.dataSource})
- 承报个人：${doctorInfo.name} (${doctorInfo.department} / ${doctorInfo.title})

根据您深厚的学术写作功底，请直接生成包含以下8大经典科学布局文档的申报书。请用Markdown排版书写每一部分，并输出符合下面界定格式的JSON：

{
  "background": "Markdown格式：第1部.立项依据与国内外研究现状（包括精准国内外综述，指涉病理痛点，阐述目前该课题的临床紧迫性，列出国内外发展动态以及3篇以上经典带DOI的国际参考文献，不少于600字）",
  "objectives": "Markdown格式：第2部.研究目标与解决的科学问题（聚焦此项目的最核心预期定量及定性目标，并分项列出最核心拟破解的科学问题机制）",
  "contents": "Markdown格式：第3部.研究内容、研究方案（深入叙述第一步干什么，第二步干什么。细节包含图像/数据采集，预处理核心算法模型，病理比对方法，至少400字）",
  "technicalRoute": "Markdown格式：第4部.具体技术路线流程（用精美专业的文字陈述逻辑，描绘从患者拉取DICOM/组织，到机器学习/分子测序特征融合、结果校验和临床转化测试的精细闭环）",
  "feasibility": "Markdown格式：第5部.可行性分析（分别就：1.临床样本资源与数据本底保障；2.学科带头人/执行人与团队的生信算法或课题历史积累；3.软硬件算力或西京等平台的伦理机制支撑等展开极具说服力的剖析）",
  "innovations": "Markdown格式：第6部.本项目特色与创新之处（逻辑鲜明列出，突出其一：技术在期相、分子或算法网络上的原创解耦合，其二：临床结合病理实证金标准的深度验证等）",
  "timeline": "Markdown格式：第7部.年度研究计划与进度安排（规范罗列自项目开题，到中间算法成型，最后到臨床前瞻多队列回訪结课题的清晰月度进度，不少于200字）",
  "expectedOutcomes": "Markdown格式：第8部.预期研究成果（列举在国际和国内临床权威期刊的SCI/核刊拟发文章目标，获得软著或国家发明专利，以及本基金对该科室建设和实际患者医疗支出的实质节省指南应用价值）"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["background", "objectives", "contents", "technicalRoute", "feasibility", "innovations", "timeline", "expectedOutcomes"],
          properties: {
            background: { type: Type.STRING },
            objectives: { type: Type.STRING },
            contents: { type: Type.STRING },
            technicalRoute: { type: Type.STRING },
            feasibility: { type: Type.STRING },
            innovations: { type: Type.STRING },
            timeline: { type: Type.STRING },
            expectedOutcomes: { type: Type.STRING }
          }
        },
        temperature: 0.3,
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Generate Proposal Error: ", error);
    res.status(500).json({ error: error.message || "Failed to generate medical proposal document via Gemini." });
  }
});

// 3. Expert Review Panel (Innovation 30%, Feasibility 25%, Clinical Value 25%, Medical Foundation 20%)
app.post("/api/gemini/generate-review", async (req, res) => {
  const { doctorInfo, fundConfig, researchBaseInfo, selectedTitle, proposalContent } = req.body;

  try {
    const prompt = `您是国家自然科学基金医学学部以及国内顶级三甲医院院级基金的特邀评审专家组。
现组织影像学、生信算法学、临床肿瘤学以及方法学四大专家评委对以下申报稿进行综合多维评审。请务必给出辛辣、切中要害、绝不敷衍、真正具备学术指导价值的真实评审意见。

【项目题目】：《${selectedTitle}》
【科室申报人】：${doctorInfo.name} (${doctorInfo.department} / ${doctorInfo.title})
【拟报模板】：${fundConfig.hospitalName} (${fundConfig.category})
【核心基本依据】：${researchBaseInfo.clinicalProblem}

【当前正在评阅的申请书内容数据】：
- 立项依据：${proposalContent?.background?.substring(0, 800)}... (省略)
- 研究目标：${proposalContent?.objectives}
- 研究内容：${proposalContent?.contents}
- 技术路线：${proposalContent?.technicalRoute}
- 可行性分析：${proposalContent?.feasibility}
- 本研究特色：${proposalContent?.innovations}

请各专家共同商议，打分，并严格按照指定JSON输出（返回的反馈和建议应极为具体、专业，指出文书中的空洞弱项并给出改进术语建议）：

{
  "overallScore": 85 (整数，满分100，各维度加权计：创新性30%, 可行性25%, 临床价值25%, 研发基础条件20%),
  "innovation": {
    "score": 83 (整数，100分制),
    "feedback": ["针对创新点在医学算法/病理解耦合等维度的评审反馈1", "反馈2"]
  },
  "feasibility": {
    "score": 88 (整数),
    "feedback": ["本研究在临床连续病例数、样本质量、标注实证、仪器保障的专家审议反馈1", "反馈2"]
  },
  "clinicalValue": {
    "score": 90 (整数),
    "feedback": ["本项目在解决实际早期临床漏诊诊断瓶颈、医生上手操作简易性等方面的评审意见"]
  },
  "foundation": {
    "score": 80 (整数),
    "feedback": ["对于申请人职称背景、过往发表核心文献记录与申请本项目匹配程度的专家审议"]
  },
  "risks": [
    "风险提示点1 (如：由于扫描层厚过大或呼吸伪影等带来的数据质量崩溃风险)",
    "风险提示点2 (如：单中心回顾队列在泛化验证时面对不同医疗设备代差由于参数不均引起的漂移)"
  ],
  "suggestions": [
    "切实修改建议1 (如：强烈建议在可行性部分增加对不同CT层厚及降噪校准前处理的方法描述)",
    "切实修改建议2 (如：建议在立项依据中额外补充关于非特质病理本底多模态亚组混淆因子分析的设计方案)"
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["overallScore", "innovation", "feasibility", "clinicalValue", "foundation", "risks", "suggestions"],
          properties: {
            overallScore: { type: Type.INTEGER },
            innovation: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            feasibility: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            clinicalValue: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            foundation: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            risks: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        },
        temperature: 0.2,
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Generate Review Error: ", error);
    res.status(500).json({ error: error.message || "Failed to trigger medical expert audit." });
  }
});

// 4. One-Click Optimization (Takes current document + expert suggestions, rewrite/improve proposal)
app.post("/api/gemini/optimize-proposal", async (req, res) => {
  const { selectedTitle, proposalContent, expertReview } = req.body;

  try {
    const prompt = `您是国内最资深的国家自然科学基金代审核心学术带头人。
请针对研究课题《${selectedTitle}》，参考评审专家组给出的以下【专家改进建议】，对当前的【研究申报书初稿】进行全面针对性补强、润色，重构出更高水准的优化版申报书内容！

【专家具体改进建议】：
${expertReview?.suggestions?.map((s: string, idx: number) => `${idx + 1}. ${s}`).join("\n")}

【当前的申报书初稿核心部分】：
--- 1. 立项依据与综述 ---
${proposalContent?.background}

--- 2. 研究方案与内容 ---
${proposalContent?.contents}

--- 3. 可行性分析 ---
${proposalContent?.feasibility}

请针对上述专家建议，在“立项依据（补充对应的特异因子/对齐背景说明）”、“研究方案（补充降噪/一致化预处理设计或细节）”、“可行性分析”等重点环节做多段深入补强，字句要极其流畅精炼，极佳地融汇专家的前瞻要求，呈现完美的中标品质。
输出格式依然要求严格输出对应八个部分的JSON Markdown格式：
{
  "background": "补强修正后的立项依据（融合建议）",
  "objectives": "补强后的研究目标",
  "contents": "补强修正后的研究内容方案（必须详细体现专家建议的预处理技术、混杂剔除等算法）",
  "technicalRoute": "补强后的技术路线陈述",
  "feasibility": "补强修正后的可行性保障说明（详细体现厚薄插值降噪设备校准等说服性论据）",
  "innovations": "本项目创新点",
  "timeline": "研究计划进度表",
  "expectedOutcomes": "预期研究成果"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["background", "objectives", "contents", "technicalRoute", "feasibility", "innovations", "timeline", "expectedOutcomes"],
          properties: {
            background: { type: Type.STRING },
            objectives: { type: Type.STRING },
            contents: { type: Type.STRING },
            technicalRoute: { type: Type.STRING },
            feasibility: { type: Type.STRING },
            innovations: { type: Type.STRING },
            timeline: { type: Type.STRING },
            expectedOutcomes: { type: Type.STRING }
          }
        },
        temperature: 0.3,
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Optimize Proposal Error: ", error);
    res.status(500).json({ error: error.message || "Failed to run AI proposal optimization." });
  }
});

// 4.5 Persistent ChatGPT-style workspace co-pilot conversational writing engine
app.post("/api/gemini/chat", async (req, res) => {
  const { message, chatHistory, activeSection, activeSectionLabel, activeSectionText, projectContext } = req.body;

  try {
    const formattedHistory = chatHistory && chatHistory.length > 0
      ? chatHistory.map((item: any) => `${item.role === "user" ? "医师" : "评审专家"}: ${item.text}`).join("\n")
      : "(暂无近期对话历史)";

    const prompt = `您是国内顶尖三甲医院医学科研基金评审专家、国家自然科学基金（国自然）医学学部特邀审稿组长、终审教授。
现在您正挂载于【AI科研写作工作台】中，协助临床医师起草、升级、润色他们正在撰写的医学项目基金申报书。

【当前申报科学项目背景】：
- 项目题目：《${projectContext?.selectedTitle || "基于深度神经网络的临床医学专项"}》
- 讨论疾病：${projectContext?.diseaseName || "临床相关重大疾病/伴发状态"}
- 核心临床痛点：${projectContext?.clinicalProblem || "尚不明确的临床检测阻抗"}
- 拟解决科学问题：${projectContext?.selectedScientificProblem || "未指明"}
- 本科题主要创新突破：${projectContext?.selectedInnovation || "未指明"}

【当前正在撰写/编辑的科学板块】：
- 章节名称：${activeSectionLabel} (${activeSection})
- 当前在线编辑器里的源文本段落：
"""
${activeSectionText || "(当前此章节为空内容状态，等待医师发出指令由您代写作起草)"}
"""

【近期学术对话上下文记录】：
${formattedHistory}

【医师当前的具体写作指令/互动提词】：
"${message}"

【您的专业学术协助指导原则】：
1. 始终使用最高标准、纯正严谨底蕴、逻辑链缜密无缺的学术医学用语。杜绝轻佻、口语化及空洞形容词。
2. 结合主流机器学习/人工智能算法在医学领域的前沿突破（如：时序循环、三维多尺度图卷积对准、多模态时空流、对比学习聚类等）或具体临床病理学和病原物理验证。
3. 若用户指令要求您“生成段落”、“重写这节”、“在末尾追加”、“扩写”或“润色”，请重点产出可以直接填入或合并至当前章节编辑器里去的高水准Markdown科学文本段落。
4. 如果是问答或策略探讨，解答要细致入微、有条不紊。
5. 每次回答中，任何可作为申报书书写补充成果的可复制学术推荐段落，请务必使用清晰可辨的 Markdown 块（例如 \`\`\`markdown ... \`\`\` 块或专门的引用标记），使界面前端可以一键拦截合并它。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.45,
      }
    });

    const replyText = response.text || "【系统提示】模型返回为空，请稍微精炼您的语言并重试。";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini Chat AI SaaS Error: ", error);
    res.status(500).json({ error: error.message || "Failed to trigger medical conversational co-pilot." });
  }
});


// 5. Generate tailored scholarly reference matching PMID or DOI and the proposal content
app.post("/api/gemini/generate-reference", async (req, res) => {
  const { pubmedIdOrDoi, selectedTitle, diseaseName, clinicalProblem, scientificProblem } = req.body;

  try {
    const prompt = `您是国内顶级医学大咖、三甲医院青年科学基金与国自然基金特邀终审评委。
现需要为一个临床医生的科研项目《${selectedTitle || "多期相CT影像组学诊断预测小肝癌MVI"}》（探讨疾病：${diseaseName || "早期小肝癌"}）补充相关的支撑文献引用。

用户输入的文献标识（PubMed ID 或 DOI）为：${pubmedIdOrDoi}
（如果是可信真实的，请尽量匹配其真实元数据。若属用户手打测试或非完全吻合的信息，请根据学科常识和课题相关学术逻辑，生成一篇高度合理、严谨可信、无学术幻觉或低级错误的国际顶尖临床/医学期刊（如Nature Medicine, Radiology, Lancet, Hepatology, JCO 等高分期刊）参考文献著录格式）。

【该项目研究背景及核心要点】：
- 讨论疾病：${diseaseName || "对应心血管/肿瘤病理"}
- 临床痛点：${clinicalProblem || "尚不明确的临床检测阻抗"}
- 拟解决科学问题：${scientificProblem || "影像组学/生信解耦的对齐机制"}

请为该项目和该文献标识进行以下两项精准学术工作：
1. 生成一条标准的 AMA/APA 格式文献著录文本（citation）。
2. 生成 3 条符合最高水准基金推荐书范式的【学术注入句式】（推荐在特定病理、前沿算法或者创新突破三个切入面展开论述，使用自然符号 [Ref] 或 [1] 作占位符代表该学术出处）。每个句式深度及科学文采极高，请站在顶级学术评审专家角度悉心推敲撰写。

请严格输出为以下 JSON 格式：
{
  "citation": "标准AMA/APA格式文献著录文本",
  "suggestedSentences": [
    "高分注入句式选项1（结合本项研究设计的病理特性）",
    "高分注入句式选项2（结合本项研究采用的前沿算法/方法学支持）",
    "高分注入句式选项3（聚焦解决该疾病临床痛点的前瞻创新价值论述）"
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["citation", "suggestedSentences"],
          properties: {
            citation: { type: Type.STRING },
            suggestedSentences: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        },
        temperature: 0.3,
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Generate Reference Error: ", error);
    res.status(500).json({ error: error.message || "Failed to generate customized reference citations." });
  }
});


// ------------- VITE FRONTEND MIDDLEWARE -------------

// In development, hook up Vite dev server. In production, serve built static assets.
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ResearchPilot Server running on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start full-stack ResearchPilot server:", err);
});
