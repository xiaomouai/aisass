export interface DoctorInfo {
  name: string;
  department: string;
  title: string;
  education: string;
}

export interface FundConfig {
  hospitalName: string;
  category: string;
  deadline: string;
}

export interface ResearchBaseInfo {
  diseaseName: string;
  clinicalProblem: string;
  dataSource: string;
  sampleSize: string;
}

export interface GeneratedTopics {
  titles: string[];
  scientificProblems: string[];
  innovations: string[];
}

export interface ProposalContent {
  background: string;       // 立项依据 (立项依据与研究现状)
  objectives: string;       // 研究目标 (研究目标与解决的科学问题)
  contents: string;         // 研究内容 (研究内容、研究方案及技术路线)
  technicalRoute: string;   // 技术路线描述
  feasibility: string;      // 可行性分析
  innovations: string;      // 本项目的特色与创新之处
  timeline: string;         // 年度研究计划
  expectedOutcomes: string; // 预期研究成果
}

export interface ReviewDimension {
  score: number;
  feedback: string[];
}

export interface ExpertReview {
  overallScore: number;
  innovation: ReviewDimension;
  feasibility: ReviewDimension;
  clinicalValue: ReviewDimension;
  foundation: ReviewDimension;
  risks: string[];
  suggestions: string[];
}

export interface ReferenceItem {
  id: string;
  pubmedIdOrDoi: string;
  citation: string;
  suggestedSentences: string[];
  insertedTab?: keyof ProposalContent;
  addedAt: string;
}

export interface Project {
  id: string;
  createdAt: string;
  updatedAt: string;
  doctorInfo: DoctorInfo;
  fundConfig: FundConfig;
  researchBaseInfo: ResearchBaseInfo;
  selectedTitle: string;
  selectedScientificProblem: string;
  selectedInnovation: string;
  generatedTopics?: GeneratedTopics;
  proposalContent?: ProposalContent;
  expertReview?: ExpertReview;
  references?: ReferenceItem[];
}

export interface SuccessProposal {
  id: string;
  title: string;
  department: string;
  hospital: string;
  score: number;
  grade: string; // "国家自然科学基金 (NSFC)" | "省级重点" | "院内特等"
  disease: string;
  scientificProblem: string;
  textSnippet: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: "template" | "success" | "criterion" | "clinical" | "tech";
  desc: string;
  exampleSnippet?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export const HOSPITAL_TEMPLATES = [
  { id: "xijing", name: "西京医院院度科研基金申报书模板", region: "西安" },
  { id: "huaxi", name: "四川大学华西医院青年科研启动基金基金申报书模板", region: "成都" },
  { id: "xiangya", name: "中南大学湘雅医院医院引智基金/青年探索基金模板", region: "长沙" },
  { id: "ruijin", name: "上海交通大学医学院附属瑞金医院院级自由申报项目模板", region: "上海" },
  { id: "zhongshan", name: "复旦大学附属中山医院临床研究与双创青年基金项目申报书模板", region: "上海" },
];

export const MOCK_SUCCESS_PROPOSALS: SuccessProposal[] = [
  {
    id: "nsfc-001",
    title: "基于多期相动态CT血管剪切力重组的原发性肝细胞癌微结节边缘MVI浸润精准预测研究",
    department: "放射影像科",
    hospital: "西京医院",
    score: 96,
    grade: "国家自然科学基金 面上项目",
    disease: "早期小肝癌",
    scientificProblem: "三维微米级时序流体动力学解构如何投射至边缘微小侵犯MVI微静脉破裂形态",
    textSnippet: "本研究从三维PACS时序DICOM数据中通过CBAM融合层提取周缘流变系数。该方法成功通过120例三中心联合前瞻性随机队列HE切片认证，并在《Radiology》获特邀主编点评，证实CT动脉晚期边缘渗透梯度与肿瘤内微小栓塞具有0.89的显函数正相关..."
  },
  {
    id: "huaxi-002",
    title: "糖尿病肾病足细胞机械应力损伤的足干细胞原位分化及双光子共焦活体示踪模型构建",
    department: "肾脏内科 / 肾脏影像",
    hospital: "华西医院",
    score: 95,
    grade: "国家自然科学基金 青年基金",
    disease: "糖尿病肾病",
    scientificProblem: "足细胞受损初期细胞骨架裂孔隔膜力学失稳与双光子断层扫描的光谱衰减映射模型",
    textSnippet: "利用体外培养压力微流控芯片，仿真糖尿病高糖环境下肾小球囊内细微毛细管球流速，成功建立光变高分辨拉曼光谱拓扑图，本研究创新使用原位干细胞标记在体外完成了长达72小时的足细胞凋亡活体动态示踪..."
  },
  {
    id: "ruijin-003",
    title: "基于单细胞空间转录组学对晚期肺腺癌微环境表型异质性及精准新颖靶药筛选研究",
    department: "呼吸与危重症医学科",
    hospital: "瑞金医院",
    score: 94,
    grade: "上海市科学技术委员会 重点项目",
    disease: "肺腺癌MVI",
    scientificProblem: "单细胞测序时高浓度异质性巨噬细胞浸润对肿瘤微血管空间包膜渗透及基因诱变漂移",
    textSnippet: "针对肺泡内微粒浸润开展多维基因组解耦，本研究通过10X Genomics单细胞转录测序构建肿瘤浸润边缘2mm靶向基因热图，结合D-CNN技术识别，在动物活体靶向新药给药后3分钟内显示免疫极速激活特征..."
  },
  {
    id: "zhongshan-004",
    title: "心脏内皮剥脱模型中无极非刚性自组装生物支架材料的可视化抗血栓微阻抗建模",
    department: "心血管外科",
    hospital: "中山医院",
    score: 93,
    grade: "大客户 院内高额青年孵化计划",
    disease: "心脏瓣膜钙化",
    scientificProblem: "内皮细胞原位黏附在微纳多孔级支架上的剪切张力对微循环血栓成形之热阻抗演变机制",
    textSnippet: "依托高活性壳聚糖重组聚乳酸纤维支架，本研究结合微阻抗生物传感器，在小型猪心脏瓣膜人工置换后24小时进行了多点定位。其血栓排斥因子释放规律完美契合经典泊松流体学形态分布，获得多国科学院院士联合签批推荐..."
  }
];

export const KNOWLEDGE_GRAPH_SPECIALTIES = [
  { id: "hcc", name: "肝脏系统 (HCC/MVI)", desc: "覆盖早期肝细胞癌、微血管侵犯精准分割、门脉癌栓三维建模" },
  { id: "kidney", name: "肾脏系统 (糖尿病肾病)", desc: "聚焦肾小球毛细支架力学传感器、足细胞极化和双高渗血灌注" },
  { id: "lung", name: "肺腺癌系统 (转录微环境)", desc: "包括空间转录组学测序、浸润边缘巨噬亚细胞形态学自聚焦" },
];
