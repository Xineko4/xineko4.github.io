export const atsResumeData = {
  fullName: 'Galih Galuh Giri Gilberto',
  preferredName: 'Gilbert',
  headline: 'AI Evaluation & QA · Process Documentation · Project Coordination',
  contact: {
    location: 'Batam, Indonesia (UTC+7)',
    workMode: 'Remote / async',
    phone: '+62 898-4080-963',
    phoneHref: 'tel:+628984080963',
    email: 'galihgilberto48@gmail.com',
    linkedinLabel: 'linkedin.com/in/galihgilberto',
    linkedinUrl: 'https://www.linkedin.com/in/galihgilberto/',
    websiteLabel: 'xineko4.github.io',
    websiteUrl: 'https://xineko4.github.io/',
  },
  summary: [
    'Six years on a live manufacturing shop floor at Panasonic, coordinating digital initiatives across production, engineering, quality, and IT — and writing the documentation that makes them stick. I write SOPs and work instructions the people running the line actually follow, and I apply the same discipline to AI output: scoring model responses against rubrics, documenting the reasoning behind every judgment, and flagging what is wrong instead of smoothing it over. I also keep the written and visual record: minutes, process photos and video, and walkthroughs for visitors.',
    'Native Indonesian, professional English (TOEIC 915), experienced in Indonesian–English localization and localization QA. Domain edge: manufacturing and Industry 4.0 vocabulary most reviewers have to look up. Available 15–20 hours/week, remote and asynchronous.',
  ],
  coreSkills: [
    {
      category: 'AI Evaluation & QA',
      items:
        'AI output quality review · rubric-based scoring and ranking · factual accuracy and instruction-following checks · pass/fail reasoning documented per case · error and inconsistency flagging · data annotation and labeling · prompt writing and rewriting · video-grounded prompt writing · verbatim transcription (Indonesian–English) · localization QA (Indonesian–English) · guideline adherence across batches',
    },
    {
      category: 'Manufacturing & Process',
      items:
        'SOP and work-instruction authoring · process documentation · shopfloor digital workflows · root-cause and defect analysis · cross-department coordination · stakeholder and vendor management · project planning, scope and milestone tracking · budget and resource tracking',
    },
    {
      category: 'Documentation & Communication',
      items:
        'minute-taking and bilingual meeting notes (Indonesian–English) · transcript review · photo and video documentation · training needs analysis · digital work instructions · VR/MR training content · training effectiveness evaluation · visitor briefings and project walkthroughs',
    },
    {
      category: 'Tools',
      items:
        'Unity · VR/MR (HoloLens 2, Meta Quest) · Blender · Microsoft Project · Excel (intermediate) · Power Query · Power BI (intermediate) · Power Platform / RPA (intermediate) · Word and Google Docs formatting',
    },
  ],
  experience: [
    {
      title: 'Smart Factory Coordinator | Industry 4.0',
      company: 'Panasonic Industrial Devices Batam',
      location: 'Batam, Indonesia',
      period: 'September 2020 – Present',
      bullets: [
        'Coordinate 6+ Smart Factory and digital initiatives across production, engineering, quality, and IT, from requirement gathering through implementation and evaluation.',
        'Authored 30+ SOPs and work instructions and maintain roughly 10 per year; convert engineering and vendor input into instructions operators can execute without escalation.',
        'Delivered 16 VR/MR training modules, mostly safety and machine simulation; tutor new team members on using the training content, 5+ per six months.',
        'Record and circulate minutes for weekly cross-department project meetings (4+ per month); capture photo and video documentation of shopfloor processes.',
        'Host roughly 2 visitors per month - audits, tours, project walkthroughs - explaining scope, workflow, and results; coordinate 3+ external vendors and track delivery milestones.',
      ],
    },
    {
      title: 'Independent AI Task Contributor',
      company: 'Outlier AI',
      location: 'Remote',
      period: 'Project-based',
      bullets: [
        'Performed quality review of AI-generated responses against client rubrics: factual accuracy, instruction-following, and consistency, with pass/fail reasoning documented for each case, at a daily target of 3 evaluated tasks.',
        'Ranked competing responses and wrote the justification for each ranking decision; flagged factual errors and guideline violations rather than editing them away.',
        'Wrote and rewrote prompts, annotated and labeled data, and completed Indonesian–English translation and localization tasks; on video-based tasks, described the source clip and wrote prompts grounded in what it showed.',
      ],
    },
    {
      title: 'VR Developer Intern',
      company: 'Panasonic Industrial Devices Batam',
      location: 'Batam, Indonesia',
      period: 'August 2019 – August 2020',
      bullets: [
        'Built immersive VR training simulations for manufacturing skill acquisition and safety compliance.',
        'Translated shopfloor training requirements into interactive scenarios and iterated from user feedback.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor’s Degree, Information Technology',
      institution: 'Universitas Ibnu Sina',
      period: '2024 – 2026 (Graduated)',
    },
    {
      degree: 'Associate’s Degree, Information Technology',
      institution: 'Politeknik Negeri Batam',
      period: 'August 2017 – August 2020',
    },
  ],
  languagesLine: {
    indonesian: 'Native',
    english: 'Professional working proficiency (TOEIC 915)',
    localization: 'Indonesian–English, both directions',
  },
  availability:
    '15–20 hours/week · weekdays 17:00–23:00 WIB · weekends full days · remote, asynchronous',
};

export function buildPlainTextResume(): string {
  const d = atsResumeData;
  const lines: string[] = [
    `${d.fullName} (${d.preferredName})`,
    d.headline,
    `${d.contact.location} · ${d.contact.workMode} · ${d.contact.phone} · ${d.contact.email} · ${d.contact.linkedinLabel} · ${d.contact.websiteLabel}`,
    '',
    'SUMMARY',
    ...d.summary,
    '',
    'CORE SKILLS',
    ...d.coreSkills.map((g) => `${g.category}: ${g.items}`),
    '',
    'EXPERIENCE',
    ...d.experience.flatMap((exp) => [
      exp.title,
      `${exp.company} · ${exp.location} · ${exp.period}`,
      ...exp.bullets.map((b) => `- ${b}`),
      '',
    ]),
    'EDUCATION',
    ...d.education.map((e) => `${e.degree} — ${e.institution} · ${e.period}`),
    '',
    'LANGUAGES & AVAILABILITY',
    `Indonesian: ${d.languagesLine.indonesian} · English: ${d.languagesLine.english} · Localization: ${d.languagesLine.localization}`,
    `Availability: ${d.availability}`,
  ];
  return lines.join('\n');
}
