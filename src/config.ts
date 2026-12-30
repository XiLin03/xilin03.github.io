export const siteConfig = {
  description: 'Xi Lin — M.S. Robotics at Johns Hopkins University. Embodied foundation models for robot manipulation. Seeking Fall 2027 Ph.D. opportunities.',
  social: {
    email: 'xlin49@jhu.edu',
    scholar: 'https://scholar.google.com/citations?user=JSBomI4AAAAJ&hl=zh-CN',
    linkedin: 'https://linkedin.com/in/xilin-jhu',
    cv: '/Xi-Lin-Resume.pdf',
    resumeZh: '/Xi-Lin-Resume-ZH.pdf',
  },
};
type Publication = {
  group: string;
  title: string;
  authors: string[];
  venue: string;
  url: string;
  role?: string;
  page?: string;
  github?: string;
  huggingface?: string;
  openreview?: string;
};

export const publicationGroups = [
  { name: 'Technical Report', open: true },
  { name: 'Agentic Robotics', open: true },
  { name: 'World Action Models', open: true },
  { name: 'Navigation', open: false },
];

export const publications: Publication[] = [
  { group: 'Technical Report', title: 'LoongForge-Embodied: A Unified Framework for Training Heterogeneous Embodied Models', authors: ['LoongForge Team, Baidu'], venue: 'Technical Report, 2026', url: 'https://arxiv.org/abs/2611.25460', page: 'https://baidu-baige.github.io/LoongForge/', github: 'https://github.com/baidu-baige/LoongForge', huggingface: 'https://huggingface.co/LoongForge' },
  { group: 'Agentic Robotics', title: 'WASD++: Writing Agents Steer Self-Improving Dreams', authors: ['Xi Lin', 'Zhixu Li', 'Wenqian Zhang', 'Zhenghao Ni', 'Dayong Fang', 'Junge Zhang', 'Jiachen Li'], venue: 'RSS 2027 · Under Review', role: 'Project lead', url: '' },
  { group: 'Agentic Robotics', title: 'WASD: Writing Agents Steer Dreams', authors: ['Xi Lin', 'Wenqian Zhang', 'Zhixu Li', 'Zhenghao Ni', 'Dayong Fang', 'Jiachen Li'], venue: 'Under Review', role: 'Project lead', url: 'https://arxiv.org/abs/2612.02446', page: 'https://wasd-tasl.github.io/' },
  { group: 'World Action Models', title: 'Utility-WAM: Correcting Future-Induced Action Changes', authors: ['Feihong Zhang', 'Xi Lin', 'Yulong Shi', 'Zuxing Lu', 'Yanghong Mei', 'Zhaopeng Gu', 'Tingyu Yuan', 'Zihao Liang', 'Yinuo Wang', 'Zhaowen Li'], venue: 'ICLR 2027', url: 'https://arxiv.org/abs/2610.39367' },
  { group: 'World Action Models', title: 'ReSync: Re-Aligning the Two Clocks of Asynchronous World-Action Models', authors: ['Xi Lin', 'Feihong Zhang', 'Yulong Shi', 'Yanghong Mei', 'Zuxing Lu', 'Xiaofan Zhu', 'Zihao Liang', 'Zhirui Gao', 'Zhaowen Li'], venue: 'ICLR 2027', url: 'https://arxiv.org/abs/2609.33944' },
  { group: 'Navigation', title: 'Dual-Anchoring: Addressing State Drift in Vision-Language Navigation', authors: ['Kangyi Wu', 'Pengna Li', 'Kailin Lyu', 'Xi Lin', 'Lin Zhao', 'Qingrong He', 'Jinjun Wang', 'Jianyi Liu'], venue: 'ECCV 2026', url: 'https://arxiv.org/abs/2604.17473' },
  { group: 'Navigation', title: 'BAT-Nav: Belief-Based Arbitration and Termination via Remaining Discoverability in Multi-Goal Semantic Navigation', authors: ['Xi Lin', 'Kangyi Wu', 'Jiayi Li', 'Jiaqiao Tang', 'Qingrong He', 'Lin Zhao'], venue: 'ICRA 2027 · Under Review', url: 'https://arxiv.org/abs/2605.16932' },
];
// Contribution symbols follow official papers or author-confirmed submission details.
export const contributionMarks: Record<string, Record<string, string>> = {
  'https://arxiv.org/abs/2612.02446': { 'Xi Lin': '*', 'Wenqian Zhang': '*', 'Zhixu Li': '*' },
  'https://arxiv.org/abs/2609.33944': { 'Xi Lin': '*', 'Feihong Zhang': '*', 'Yulong Shi': '*' },
  'https://arxiv.org/abs/2610.39367': { 'Feihong Zhang': '*', 'Xi Lin': '*', 'Yulong Shi': '*' },
  'https://arxiv.org/abs/2604.17473': { 'Kangyi Wu': '†', 'Pengna Li': '†', 'Kailin Lyu': '‡', 'Xi Lin': '‡' },
  'RepNWM: Effective Representation Modeling and Exploitation for Navigation World Action Models': { 'Yanghong Mei': '*', 'Longteng Guo': '*', 'MingMing Yu': '*' },
};
export const experience = [
  { org: 'Baidu', team: 'Baige - LoongForge Team', role: 'Research Scientist Intern', focus: 'Unified Robot-Use Agent (RUA) Pretraining & Co-Training', date: 'Dec 2026 – Present', logo: '/logos/baidu.svg' },
  { org: 'Huawei', team: 'Automotive BU - PaiX Lab', role: 'Research Scientist Intern', focus: 'World-Action Model Pretraining & Representation Learning', date: 'Apr 2026 – Sep 2026', logo: '/logos/huawei.svg' },
  { org: 'JD.com', team: 'Explore Academy', role: 'Research Scientist Intern', focus: 'Vision-Language Navigation & Embodied Decision-Making', date: 'Nov 2025 – Apr 2026', logo: '/logos/jd.svg' },
  { org: 'Xiaomi', team: 'Robotics Department', role: 'Robotics Engineering Intern', focus: 'Humanoid Whole-Body Control', date: 'Aug 2025 – Nov 2025', logo: '/logos/xiaomi.svg' },
  { org: 'Tsinghua University', team: 'Institute for AI Industry Research', role: 'Research Engineer Intern', focus: 'Complex-Terrain Humanoid Locomotion', date: 'Jan 2025 – Aug 2025', logo: '/logos/tsinghua.svg' },
];
