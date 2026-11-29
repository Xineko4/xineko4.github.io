export type WorkGroup = 'ai-eval' | 'docs-quality' | 'factory-xr';

export interface CaseStudyMeta {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  badgeType: 'anonymized' | 'eval' | 'sample' | 'synthetic';
  metricHighlight: string;
  summary: string;
  shortSummary: string;
  category: string;
  group: WorkGroup;
  domains: string[];
}

export const workGroupLabels: Record<WorkGroup, { label: string; countLabel: string; description: string }> = {
  'ai-eval': {
    label: 'AI Eval & Localization',
    countLabel: '3 Studies',
    description: 'Rubric-based response scoring, multimodal video-grounded prompts, and ID–EN technical localization QA.',
  },
  'docs-quality': {
    label: 'Process Docs & Quality',
    countLabel: '3 Studies',
    description: 'Shopfloor SOP standardization, workplace benchmark task synthesis, and Pareto/Fishbone defect analysis.',
  },
  'factory-xr': {
    label: 'Smart Factory & XR',
    countLabel: '2 Studies',
    description: 'Cross-departmental Industry 4.0 project delivery and immersive Unity VR/MR training modules.',
  },
};

export const profileData = {
  name: "Gilbert",
  displayName: "Gilbert",
  location: "Indonesia",
  email: "galihgilberto48@gmail.com",
  linkedin: "https://www.linkedin.com/in/galihgilberto/",
  headline: "Digital Training, AI Evaluation & Project Delivery",
  smartFactoryExperienceYears: 6,
  projectScope: "Multiple projects across departments",
  heroSummary: "I bring six years of manufacturing project delivery, hands-on VR/MR training development, and project-based AI evaluation to remote teams that need clear execution and careful review.",
  shortProfile: "I am a project management and digital training professional with six years of experience supporting manufacturing initiatives across multiple departments. My experience covers project planning, coordination, implementation, monitoring and evaluation, stakeholder management, and budget/resource management. My training work includes VR and Mixed Reality (MR) training, digital work instructions, training content development, training needs analysis, and training effectiveness evaluation. I also have project-based AI task experience.",
  aboutText: [
    "My professional background combines manufacturing operations, Smart Factory project coordination, and digital training solutions. Over six years, I have handled projects across departments, supporting work from planning and coordination through implementation, monitoring, and evaluation. My training-solution experience includes VR and Mixed Reality (MR) training, digital work instructions, training content development, training needs analysis, and training effectiveness evaluation.",
    "I have also completed project-based AI data tasks, including AI response evaluation, response comparison and ranking, factual accuracy checks, prompt writing, response rewriting, video-grounded prompt writing, data annotation and labeling, instruction-following evaluation, and Indonesian–English translation/localization QA tasks.",
    "I am interested in remote opportunities where practical workplace knowledge, structured problem-solving, process documentation, and careful evaluation of AI-generated content are valuable."
  ],
  responsibilities: [
    "Project planning",
    "Coordination",
    "Implementation",
    "Monitoring and evaluation",
    "Stakeholder management",
    "Budget and resource management"
  ],
  trainingSolutions: [
    "VR training",
    "Mixed Reality (MR) training",
    "Digital work instructions",
    "Training content development",
    "Training needs analysis",
    "Training effectiveness evaluation"
  ],
  reportedImpact: [
    "Reduced training time",
    "Improved accessibility"
  ],
  aiTaskExperience: [
    "AI response evaluation",
    "Response comparison and ranking",
    "Factual accuracy checks",
    "Prompt writing & rewriting",
    "Video-grounded prompt writing",
    "Data annotation and labeling",
    "Instruction-following evaluation",
    "Indonesian–English localization QA",
    "Verbatim transcription (ID–EN)"
  ],
  experience: [
    {
      title: "Smart Factory Coordinator | Industry 4.0",
      organization: "Panasonic Industrial Devices Batam",
      period: "September 2020 – Present",
      type: "Full-time",
      details: "Coordinating 6+ Smart Factory and digital initiatives across production, engineering, quality, and IT; authored 30+ SOPs and work instructions (~10 maintained/year), delivered 16 VR/MR training modules, and recorded bilingual minutes for weekly cross-department meetings (4+/month)."
    },
    {
      title: "Independent AI Task Contributor",
      organization: "Outlier AI",
      period: "Project-based",
      type: "Project-based Contributor",
      details: "Performed rubric-based quality review of AI responses (daily target of 3 evaluated tasks) with documented pass/fail reasoning, ranking justifications, error flagging, video-grounded prompt writing, and Indonesian–English localization QA."
    },
    {
      title: "VR Developer Intern",
      organization: "Panasonic Industrial Devices Batam",
      period: "August 2019 – August 2020",
      type: "Internship",
      details: "Developed immersive VR training content and simulations designed to support manufacturing floor skill acquisition and safety compliance."
    }
  ],
  education: {
    qualification: "Bachelor’s Degree, Information Technology",
    institution: "Universitas Ibnu Sina",
    period: "2024 – 2026 (Graduated)"
  },
  priorEducation: {
    qualification: "Associate’s Degree, Information Technology",
    institution: "Politeknik Negeri Batam",
    period: "August 2017 – August 2020"
  },
  coreSkillGroups: [
    {
      label: "AI & Evaluation",
      skills: ["AI Response Evaluation & Ranking", "Technical Fact-Checking & Video Prompts", "Rubric Design & Localization QA (TOEIC 915)"]
    },
    {
      label: "Quality & Process",
      skills: ["SOP & Work-Instruction Authoring (30+)", "Root-Cause & Defect Analysis", "Cross-Department Coordination"]
    },
    {
      label: "Documentation & Language",
      skills: ["Bilingual Meeting Minutes (ID–EN)", "Indonesian–English Technical Review", "Verbatim Transcription & Visual Records"]
    }
  ],
  tools: [
    { name: "Outlier AI", domain: "AI response evaluation, comparison & ranking, factual accuracy checks, annotation & labeling, guideline-based review" },
    { name: "Google Gemini", domain: "Prompt writing, response rewriting, and evaluation benchmarking" },
    { name: "Microsoft Excel & Power Query", domain: "Data organization, pivot tables, progress tracking, and reporting (self-rated intermediate)" },
    { name: "Power BI", domain: "Dashboard and reporting for operational data (self-rated intermediate)" },
    { name: "Power Platform / RPA", domain: "Workflow automation and RPA support (self-rated intermediate)" },
    { name: "Unity", domain: "VR/MR training development, interactive modules, 3D asset integration, and testing" },
    { name: "HoloLens 2 / Meta Quest", domain: "Mixed Reality training delivery and device-aware interaction design" },
    { name: "Blender", domain: "3D asset creation and optimization for VR/MR training content" },
    { name: "Microsoft Project", domain: "Project planning and schedule tracking" },
    { name: "Word & Google Docs", domain: "Standardized SOP formatting, work instructions, and bilingual meeting minutes" }
  ],
  unverifiedClaimsNotice: "To ensure absolute professional transparency: no claims are made to Data Scientist titles, advanced Python/SQL programming, machine learning model architecture, PMP certification, or proprietary confidential metrics."
};

export const caseStudiesList: CaseStudyMeta[] = [
  {
    id: "ai-eval",
    slug: "ai-response-evaluation",
    title: "AI Response Evaluation & Data Quality Framework",
    shortTitle: "AI Response Evaluation & Rubric QA",
    badge: "Independent task + sample",
    badgeType: "eval",
    metricHighlight: "Daily Target: 3 Full Rubric Evals",
    category: "AI Evaluation & QA",
    group: "ai-eval",
    summary: "Systematic multi-dimensional criteria evaluation comparing model candidate outputs across factual accuracy, instruction following, clarity, and safety with documented pass/fail reasoning.",
    shortSummary: "Side-by-side model scoring across factual accuracy, instruction adherence, and safety with documented pass/fail reasoning.",
    domains: ["Response Ranking", "Fact Checking", "Pass/Fail Reasoning", "Instruction Adherence"]
  },
  {
    id: "video-ai",
    slug: "video-grounded-ai-evaluation",
    title: "Video-Grounded Prompt Authoring & Multimodal Response QA",
    shortTitle: "Video-Grounded Prompts & Multimodal QA",
    badge: "Independent task + sample",
    badgeType: "eval",
    metricHighlight: "Temporal & Visual Grounding",
    category: "Multimodal AI Evaluation",
    group: "ai-eval",
    summary: "Objective scene decomposition, temporal prompt writing, and hallucination auditing for video-based AI tasks—ensuring responses stay strictly anchored to observable visual evidence.",
    shortSummary: "Describing source video clips, authoring grounded prompts, and flagging visual or temporal hallucinations in multimodal outputs.",
    domains: ["Video-Grounded Prompts", "Visual Fact-Checking", "Temporal Ordering", "Hallucination Flagging"]
  },
  {
    id: "loc-qa",
    slug: "technical-localization-qa",
    title: "Indonesian–English Technical Localization QA & Verbatim Transcription",
    shortTitle: "ID–EN Technical Localization & Transcription QA",
    badge: "Independent task + sample",
    badgeType: "eval",
    metricHighlight: "TOEIC 915 • Bidirectional ID↔EN",
    category: "Localization & Transcription QA",
    group: "ai-eval",
    summary: "Bilingual quality assurance and verbatim transcription protocol leveraging native Indonesian, professional English (TOEIC 915), and deep Industry 4.0 shopfloor terminology.",
    shortSummary: "Auditing Indonesian–English translations and verbatim transcripts for manufacturing terminology accuracy and guideline compliance.",
    domains: ["Localization QA (ID–EN)", "Verbatim Transcription", "Industry 4.0 Terminology", "Batch Consistency"]
  },
  {
    id: "sop-std",
    slug: "shopfloor-sop-standardization",
    title: "Shopfloor SOP Authoring & Operator Work-Instruction Standardization",
    shortTitle: "Shopfloor SOP & Work-Instruction System",
    badge: "Experience-based + sample",
    badgeType: "anonymized",
    metricHighlight: "30+ SOPs • ~10 Maintained/Yr",
    category: "Process Documentation",
    group: "docs-quality",
    summary: "Translating dense engineering and external vendor inputs into visual, step-by-step operator instructions that line personnel execute without escalation.",
    shortSummary: "Converting vendor and engineering specs into visual operator SOPs backed by 30+ authored documents and weekly review minutes.",
    domains: ["30+ SOPs Authored", "Work Instructions", "Bilingual Minutes", "Zero-Escalation Execution"]
  },
  {
    id: "task-creation",
    slug: "workplace-task-creation",
    title: "Professional Workplace Task Creation for AI Benchmarking",
    shortTitle: "Workplace Benchmark Task & Rubric Design",
    badge: "Illustrative portfolio sample",
    badgeType: "sample",
    metricHighlight: "Prompt + Reference + Rubric",
    category: "AI Benchmarking Design",
    group: "docs-quality",
    summary: "Original synthetic workplace scenario designed to evaluate complex reasoning: scenario prompt, reference data, expected deliverables, and grading rubric.",
    shortSummary: "End-to-end benchmark task synthesis combining realistic operational constraints, reference datasets, and multi-criteria scoring rubrics.",
    domains: ["Prompt Writing", "Scenario Synthesis", "Rubric Design", "Illustrative Benchmark"]
  },
  {
    id: "quality-analysis",
    slug: "manufacturing-quality-analysis",
    title: "Manufacturing Quality & Defect Trend Analysis",
    shortTitle: "Manufacturing Quality & Pareto Analysis",
    badge: "Synthetic data demo",
    badgeType: "synthetic",
    metricHighlight: "Pareto 80/20 & Fishbone RCA",
    category: "Manufacturing Quality",
    group: "docs-quality",
    summary: "Demonstration of structured quality data analysis using synthetic assembly line defect counts, Pareto frequency prioritization, and Fishbone root-cause exploration.",
    shortSummary: "Prioritizing assembly defect logs with Pareto (80/20) analysis and mapping 6M root causes via Ishikawa Fishbone diagrams.",
    domains: ["Pareto Prioritization", "Fishbone RCA", "Defect Categorization", "Synthetic Dataset"]
  },
  {
    id: "sf-pm",
    slug: "smart-factory-project-management",
    title: "Smart Factory Project Management Across Manufacturing Departments",
    shortTitle: "Smart Factory Cross-Dept Project Delivery",
    badge: "Experience-based — anonymized",
    badgeType: "anonymized",
    metricHighlight: "6+ Initiatives • 3+ Vendors",
    category: "Smart Factory & PMO",
    group: "factory-xr",
    summary: "Cross-departmental project delivery framework covering needs analysis, scoping, multi-department coordination, external vendor tracking, and visitor walkthroughs.",
    shortSummary: "Coordinating 6+ Smart Factory initiatives across production, engineering, quality, and IT with weekly minutes and vendor tracking.",
    domains: ["6+ Initiatives", "Cross-Dept PMO", "Vendor Management", "Visitor Walkthroughs"]
  },
  {
    id: "training-solutions",
    slug: "digital-training-solutions",
    title: "Digital Training Solutions: VR, MR & Digital Work Instructions",
    shortTitle: "VR/MR Training & Digital Work Instructions",
    badge: "Experience-based — anonymized",
    badgeType: "anonymized",
    metricHighlight: "16 VR/MR Modules • 5+ Tutored/6m",
    category: "Digital Learning, VR & MR",
    group: "factory-xr",
    summary: "End-to-end training lifecycle from instructional needs assessment to delivering 16 Unity VR/MR safety and machine simulations and tutoring new team members.",
    shortSummary: "Delivering 16 Unity VR/MR safety and machine simulation modules on HoloLens 2 & Meta Quest and tutoring 5+ staff per 6 months.",
    domains: ["16 VR/MR Modules", "Unity & HoloLens 2", "Training Needs Analysis", "Operator Tutoring"]
  }
];
