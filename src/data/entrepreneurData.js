// Programmatic + curated mock data for entrepreneur dashboard (~50 items per section)

const statuses = ['completed', 'in-progress', 'pending', 'todo', 'done', 'overdue', 'upcoming'];
const priorities = ['high', 'medium', 'low'];
const potentials = ['High', 'Medium', 'Low'];
const modes = ['Online', 'Hybrid', 'In-Person'];
const sectors = ['Food Processing', 'Agriculture', 'Export', 'Finance', 'Marketing', 'Compliance', 'Technology', 'Operations'];

const schemeTemplates = [
  ['PMFME Scheme', 'Up to ₹10L subsidy', true], ['Stand-Up India', '₹10L–₹1Cr loan', true],
  ['MUDRA Shishu', 'Up to ₹50K', true], ['MUDRA Kishore', '₹50K–₹5L', true], ['MUDRA Tarun', '₹5L–₹10L', true],
  ['CGTMSE Collateral-free', 'Up to ₹2Cr', false], ['PMEGP', 'Up to ₹25L subsidy', true],
  ['Credit Guarantee Fund', 'Up to ₹50L', true], ['NABARD Agri-Business', 'Up to ₹50L', false],
  ['SIDBI Growth Capital', '₹25L–₹2Cr', true], ['Stand-Up India (Women)', '₹10L–₹1Cr', true],
  ['ASPIRE Scheme', 'Up to ₹1Cr', false], ['SFURTI Cluster', 'Up to ₹2.5Cr', false],
  ['ZED Certification', 'Subsidy on certification', true], ['TEQIP Export Promotion', 'Export subsidy', true],
  ['Marketing Assistance', 'Up to ₹5L', true], ['Technology Upgradation', 'Up to ₹15L', false],
  ['Solar Rooftop Subsidy', 'Up to ₹78K', true], ['Cold Chain Subsidy', 'Up to ₹10L', true],
  ['Organic Certification', 'Up to ₹5L', true],
];

const goalTemplates = [
  'Obtain FSSAI License', 'Expand to new district', 'Achieve revenue target', 'Hire skilled workers',
  'Launch e-commerce store', 'Get ISO certification', 'Secure export license', 'Open second outlet',
  'Reduce operational costs by 10%', 'Implement ERP system', 'Build distributor network',
  'Achieve break-even', 'Register trademark', 'Get APEDA registration', 'Setup cold storage',
  'Partner with retail chain', 'Launch private label', 'Improve packaging standards',
  'Digital marketing campaign', 'Obtain GST composition scheme', 'Apply for patent',
  'Women entrepreneur award', 'Carbon neutral certification', 'HACCP compliance',
  'Enter institutional supply', 'Franchise model pilot', 'Raise seed funding',
  'Automate production line', 'Launch mobile app', 'Expand to 5 cities',
];

const taskTemplates = [
  'Upload quarterly financial statements', 'Complete compliance module', 'Respond to mentor feedback',
  'Submit scheme application', 'Attend training workshop', 'Renew business license',
  'Update business plan', 'File GST return', 'Schedule audit meeting', 'Review cash flow forecast',
  'Send invoice to client', 'Update product catalog', 'Respond to buyer inquiry',
  'Prepare export documentation', 'Upload bank statements', 'Complete KYC verification',
  'Review insurance policy', 'Update Udyam registration', 'Submit monthly sales report',
  'Book mentor session', 'Download compliance checklist', 'Sign vendor agreement',
  'Prepare pitch deck', 'Update employee records', 'Review tax deductions',
];

const marketTemplates = [
  ['Organic food demand in Tier-2 cities', 'Central India'], ['Export to UAE & Singapore', 'International'],
  ['Institutional supply to hospitals', 'Maharashtra'], ['Quick-commerce grocery platforms', 'Pan India'],
  ['Airport retail organic stores', 'Metro cities'], ['Corporate canteen supply', 'Pune & Mumbai'],
  ['Amazon Fresh partnership', 'E-Commerce'], ['BigBasket vendor onboarding', 'Online'],
  ['Defence canteen supply', 'Government'], ['School mid-day meal program', 'State Govt'],
  ['Hotel & restaurant bulk supply', 'Hospitality'], ['Cloud kitchen partnerships', 'Urban'],
  ['Farm-to-table restaurant chains', 'Premium segment'], ['Ayurveda wellness brands', 'Health sector'],
  ['Baby food organic segment', 'Niche market'], ['Senior nutrition products', 'Healthcare'],
  ['Co-working space cafeterias', 'B2B'], ['Railway station kiosks', 'Travel retail'],
];

const fundingTemplates = [
  ['SIDBI Growth Capital', '₹25L–₹2Cr', 'Equity + Debt'], ['NABARD Agri-Business Loan', 'Up to ₹50L', 'Term Loan'],
  ['Pune Angels Network', '₹10L–₹1Cr', 'Equity'], ['Venture Catalysts', '₹25L–₹5Cr', 'Equity'],
  ['Bank of Maharashtra MSME', 'Up to ₹25L', 'Term Loan'], ['SBI SME Smart Score', 'Up to ₹1Cr', 'Working Capital'],
  ['HDFC Business Loan', 'Up to ₹40L', 'Term Loan'], ['ICICI MSME Express', 'Up to ₹50L', 'Overdraft'],
  ['Axis Bank Business Lending', 'Up to ₹75L', 'Term Loan'], ['Kotak MSME Loan', 'Up to ₹30L', 'Term Loan'],
  ['IndusInd Working Capital', 'Up to ₹20L', 'Overdraft'], ['Yes Bank Trade Finance', 'Up to ₹1Cr', 'Trade Finance'],
  ['RBL Business Loan', 'Up to ₹35L', 'Term Loan'], ['Tata Capital MSME', 'Up to ₹50L', 'Term Loan'],
  ['Bajaj Finserv Business', 'Up to ₹45L', 'Term Loan'], ['Lendingkart MSME', 'Up to ₹10L', 'Unsecured'],
  ['FlexiLoans', 'Up to ₹15L', 'Unsecured'], ['CredAble Invoice Discount', 'Up to ₹25L', 'Invoice Finance'],
];

const trainingTemplates = [
  'Export Readiness Workshop', 'Digital Marketing for MSMEs', 'Financial Planning Masterclass',
  'GST Compliance Bootcamp', 'Food Safety & HACCP Training', 'E-Commerce Selling Masterclass',
  'Business Plan Writing', 'Pitch Deck Preparation', 'Supply Chain Optimization',
  'Women Entrepreneurship Summit', 'Organic Certification Process', 'Cold Chain Management',
  'Social Media Marketing', 'Bookkeeping for Non-Accountants', 'Legal Compliance for MSMEs',
  'Customer Relationship Management', 'Negotiation Skills for Entrepreneurs', 'Quality Control Systems',
  'Packaging & Labeling Standards', 'Intellectual Property Rights', 'Leadership for Founders',
  'Data Analytics for Business', 'WhatsApp Business Marketing', 'Amazon Seller Central Training',
  'Export Documentation Workshop', 'Sustainability in Business', 'Franchise Development',
];

const mentorFirst = ['Dr.', 'Prof.', 'Shri', 'Smt.', 'CA', 'CS'];
const mentorLast = ['Kulkarni', 'Deshmukh', 'Patel', 'Sharma', 'Reddy', 'Iyer', 'Nair', 'Gupta', 'Singh', 'Verma', 'Joshi', 'Mehta', 'Rao', 'Chopra', 'Malhotra'];
const mentorExpertise = [
  'Food Processing & Export', 'MSME Finance & Compliance', 'Supply Chain & Logistics',
  'Digital Marketing', 'Legal & Regulatory Affairs', 'Quality Assurance & HACCP',
  'Export Documentation', 'Business Strategy', 'Fundraising & Investor Relations',
  'E-Commerce & Retail', 'Agricultural Marketing', 'Brand Building',
  'Tax Planning & GST', 'Operations Management', 'Human Resources',
];

const complianceTemplates = [
  'GST Return Filing (GSTR-3B)', 'GST Return Filing (GSTR-1)', 'FSSAI License Renewal',
  'Annual ROC Filing', 'PF/ESI Monthly Deposit', 'TDS Return Filing', 'Professional Tax Payment',
  'Shop & Establishment Renewal', 'Fire Safety NOC Renewal', 'Pollution Control Board Consent',
  'Trade License Renewal', 'Udyam Registration Update', 'Income Tax Return Filing',
  'Advance Tax Payment', 'Labour Welfare Fund', 'Contract Labour License',
  'Weights & Measures Verification', 'APEDA Registration Renewal', 'Export License Renewal',
  'Insurance Policy Renewal', 'Bank KYC Update', 'MSME Udyam Re-verification',
];

const moduleTemplates = [
  'Business Fundamentals', 'Financial Management', 'Marketing & Sales', 'Legal & Compliance',
  'Export & International Trade', 'Digital Transformation', 'Tax Compliance 101',
  'GST for MSMEs', 'Bookkeeping Basics', 'Cash Flow Management', 'Pricing Strategy',
  'Customer Acquisition', 'Social Media Marketing', 'E-Commerce Setup', 'Inventory Management',
  'Supply Chain Basics', 'Quality Management', 'Food Safety Standards', 'HACCP Introduction',
  'Export Documentation', 'Letter of Credit', 'Incoterms Explained', 'Customs Clearance',
  'Intellectual Property', 'Contract Law Basics', 'Labour Law Compliance', 'Environmental Compliance',
  'Business Plan Writing', 'Pitch Deck Creation', 'Fundraising Essentials', 'Investor Relations',
  'Leadership Skills', 'Team Management', 'Conflict Resolution', 'Negotiation Skills',
  'Data Analytics Intro', 'AI for Business', 'Cloud Accounting', 'Cybersecurity Basics',
  'Sustainability Practices', 'Women Entrepreneurship', 'Rural Business Models',
  'Franchise Development', 'Brand Building', 'Customer Service Excellence', 'Risk Management',
  'Insurance for MSMEs', 'Government Schemes Guide', 'Udyam Registration', 'Digital Payments',
  'Voice of Customer', 'Product Development', 'Lean Operations', 'Six Sigma Basics',
];

const milestoneTemplates = [
  ['Business Registration', 'completed'], ['Udyam Registration', 'completed'], ['First Customer', 'completed'],
  ['First ₹1L Revenue', 'completed'], ['First ₹10L Revenue', 'completed'], ['FSSAI Certification', 'completed'],
  ['GST Registration', 'completed'], ['First Employee Hired', 'completed'], ['Break-even Achieved', 'completed'],
  ['₹25L Revenue', 'completed'], ['Bank Loan Approved', 'completed'], ['E-Commerce Launch', 'completed'],
  ['First Export Order', 'completed'], ['ISO Certification', 'completed'], ['50th Customer', 'completed'],
  ['₹50L Revenue Target', 'current'], ['100th Customer', 'current'], ['Second Branch Opening', 'current'],
  ['Export License', 'upcoming'], ['₹1Cr Revenue', 'upcoming'], ['Series A Funding', 'upcoming'],
  ['National Distribution', 'upcoming'], ['IPO Preparation', 'upcoming'], ['100 Employees', 'upcoming'],
];

function pad(n) { return String(n).padStart(2, '0'); }
function dateOffset(days) {
  const d = new Date('2026-07-10');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function pick(arr, i) { return arr[i % arr.length]; }

export function buildEntrepreneurData(base) {
  return {
    ...base,
    totalModules: 54,
    modulesCompleted: 32,
    learningProgress: 59,

    learningModules: moduleTemplates.map((name, i) => ({
      name,
      progress: i < 12 ? 100 : i < 22 ? Math.floor(40 + (i * 3) % 60) : i < 32 ? Math.floor((i * 7) % 40) : 0,
      duration: `${1 + (i % 4)}h ${15 + (i * 5) % 45}m`,
      lessons: 4 + (i % 8),
      completedLessons: i < 12 ? 4 + (i % 8) : Math.floor((4 + (i % 8)) * ((i * 7) % 100) / 100),
      category: pick(sectors, i),
      lastAccessed: i < 32 ? dateOffset(-(i % 30)) : null,
      certificate: i < 12,
    })),

    learningHistory: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      module: pick(moduleTemplates, i),
      action: pick(['Completed lesson', 'Started module', 'Quiz passed', 'Certificate earned', 'Video watched'], i),
      date: dateOffset(-(i * 2)),
      score: i % 3 === 0 ? `${70 + (i % 30)}%` : '—',
      timeSpent: `${10 + (i % 50)} min`,
    })),

    goals: goalTemplates.slice(0, 50).map((title, i) => ({
      id: i + 1,
      title,
      status: pick(['completed', 'in-progress', 'pending'], i),
      due: dateOffset(10 + i * 7),
      category: pick(sectors, i),
      progress: pick(['completed', 'in-progress', 'pending'], i) === 'completed' ? 100 : Math.floor((i * 13) % 95),
      owner: i % 4 === 0 ? 'Team' : 'Priya Sharma',
    })),

    recommendedActions: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      action: pick(taskTemplates, i) + (i > 24 ? ` (${pick(sectors, i)})` : ''),
      priority: pick(priorities, i),
      due: dateOffset(i % 14),
      category: pick(sectors, i),
    })),

    schemeEligibility: Array.from({ length: 50 }, (_, i) => {
      const t = schemeTemplates[i % schemeTemplates.length];
      return {
        id: `SCH-${1000 + i}`,
        name: i < schemeTemplates.length ? t[0] : `${t[0]} (Batch ${Math.floor(i / schemeTemplates.length) + 1})`,
        benefit: t[1],
        eligible: i % 5 !== 0 ? t[2] : false,
        deadline: i % 3 === 0 ? 'Open' : dateOffset(30 + i * 5),
        ministry: pick(['MSME', 'NABARD', 'SIDBI', 'MoF', 'DPIIT'], i),
        applied: i % 7 === 0,
        status: pick(['Not Applied', 'Applied', 'Under Review', 'Approved', 'Rejected'], i),
      };
    }),

    complianceReminders: complianceTemplates.slice(0, 22).concat(
      Array.from({ length: 28 }, (_, i) => pick(complianceTemplates, i + 22) + ` (Q${(i % 4) + 1})`)
    ).map((item, i) => ({
      id: i + 1,
      item,
      due: dateOffset(-5 + (i * 3) % 60),
      status: i % 9 === 0 ? 'overdue' : i % 4 === 0 ? 'upcoming' : 'scheduled',
      authority: pick(['GST Dept', 'FSSAI', 'ROC', 'EPFO', 'ESIC', 'Municipal Corp', 'PCB'], i),
      penalty: i % 9 === 0 ? `₹${(1 + i % 10) * 500}/day` : '—',
    })),

    marketOpportunities: Array.from({ length: 50 }, (_, i) => {
      const t = marketTemplates[i % marketTemplates.length];
      return {
        id: `MKT-${2000 + i}`,
        title: i < marketTemplates.length ? t[0] : `${t[0]} — Phase ${Math.floor(i / marketTemplates.length) + 1}`,
        region: t[1],
        potential: pick(potentials, i),
        estimatedValue: `₹${2 + (i % 48)}L/yr`,
        buyer: pick(['Reliance Retail', 'BigBasket', 'Amazon', 'DMart', 'Apollo', 'ITC', 'Taj Hotels', 'IRCTC'], i),
        status: pick(['New', 'Contacted', 'In Discussion', 'Proposal Sent', 'Won', 'Lost'], i),
        matchScore: 60 + (i % 40),
      };
    }),

    fundingOpportunities: Array.from({ length: 50 }, (_, i) => {
      const t = fundingTemplates[i % fundingTemplates.length];
      return {
        id: `FND-${3000 + i}`,
        name: i < fundingTemplates.length ? t[0] : `${t[0]} Program ${Math.floor(i / fundingTemplates.length) + 1}`,
        amount: t[1],
        type: t[2],
        match: 55 + (i % 45),
        interestRate: t[2] === 'Equity' ? '—' : `${8 + (i % 8)}.${i % 10}%`,
        tenure: pick(['12 months', '24 months', '36 months', '60 months', 'Flexible'], i),
        applied: i % 8 === 0,
      };
    }),

    trainingProgrammes: Array.from({ length: 50 }, (_, i) => ({
      id: `TRN-${4000 + i}`,
      title: pick(trainingTemplates, i),
      date: dateOffset(5 + i * 4),
      mode: pick(modes, i),
      seats: Math.max(2, 30 - (i % 28)),
      duration: `${2 + (i % 6)} hours`,
      trainer: `${pick(mentorFirst, i)} ${pick(mentorLast, i + 3)}`,
      fee: i % 5 === 0 ? 'Free' : `₹${500 + (i % 10) * 500}`,
      registered: i % 6 === 0,
      category: pick(sectors, i),
    })),

    mentors: Array.from({ length: 50 }, (_, i) => ({
      id: `MNT-${5000 + i}`,
      name: `${pick(mentorFirst, i)} ${pick(mentorLast, i)} ${pick(mentorLast, i + 5)}`.replace('Dr. Dr.', 'Dr.').replace('Prof. Prof.', 'Prof.'),
      expertise: pick(mentorExpertise, i),
      rating: (4.0 + (i % 10) / 10).toFixed(1),
      sessions: 10 + (i * 3) % 90,
      availability: pick(['Available', 'Busy', 'Available Next Week'], i),
      language: pick(['English', 'Hindi', 'Marathi', 'English, Hindi', 'Tamil', 'Telugu'], i),
      experience: `${5 + (i % 25)} years`,
      hourlyRate: i % 4 === 0 ? 'Free (Govt Programme)' : `₹${1000 + (i % 5) * 500}/hr`,
    })),

    tasks: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      task: pick(taskTemplates, i),
      status: pick(['done', 'in-progress', 'todo'], i),
      due: dateOffset(-3 + (i * 2) % 45),
      assignee: pick(['Priya Sharma', 'Finance Team', 'Operations', 'Compliance Officer'], i),
      priority: pick(priorities, i),
      category: pick(sectors, i),
    })),

    milestones: milestoneTemplates.map(([title, status], i) => ({
      id: i + 1,
      title,
      date: status === 'upcoming' ? dateOffset(60 + i * 30) : status === 'current' ? dateOffset(15 + i * 5) : dateOffset(-700 + i * 40),
      status,
      description: pick([
        'Key business achievement unlocked',
        'Regulatory milestone completed',
        'Revenue milestone reached',
        'Expansion milestone in progress',
        'Future growth target',
      ], i),
    })),

    monthlyActivity: [
      { month: 'Jan', logins: 18, modules: 2, tasks: 5, mentorSessions: 1, schemes: 0 },
      { month: 'Feb', logins: 22, modules: 3, tasks: 7, mentorSessions: 2, schemes: 1 },
      { month: 'Mar', logins: 15, modules: 1, tasks: 4, mentorSessions: 0, schemes: 0 },
      { month: 'Apr', logins: 28, modules: 4, tasks: 8, mentorSessions: 2, schemes: 1 },
      { month: 'May', logins: 24, modules: 2, tasks: 6, mentorSessions: 1, schemes: 0 },
      { month: 'Jun', logins: 30, modules: 3, tasks: 9, mentorSessions: 3, schemes: 2 },
      { month: 'Jul', logins: 26, modules: 4, tasks: 7, mentorSessions: 2, schemes: 1 },
      { month: 'Aug', logins: 0, modules: 0, tasks: 0, mentorSessions: 0, schemes: 0 },
    ].slice(0, 7),

    healthBreakdown: [
      { factor: 'Financial Health', score: 82, weight: 25 },
      { factor: 'Compliance Status', score: 68, weight: 20 },
      { factor: 'Learning Progress', score: 74, weight: 15 },
      { factor: 'Market Readiness', score: 80, weight: 15 },
      { factor: 'Operations Efficiency', score: 76, weight: 15 },
      { factor: 'Digital Adoption', score: 70, weight: 10 },
    ],

    recentNotifications: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      message: pick([
        'New scheme eligibility match found',
        'Compliance deadline approaching',
        'Mentor session confirmed',
        'Training seat available',
        'Market opportunity alert',
        'Funding match updated',
        'Module certificate ready',
        'Task reminder',
      ], i),
      time: pick(['2 min ago', '15 min ago', '1 hr ago', '3 hrs ago', 'Yesterday', '2 days ago'], i),
      type: pick(['scheme', 'compliance', 'mentor', 'training', 'market', 'funding', 'learning', 'task'], i),
      read: i > 8,
    })),

    aiInsights: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      insight: pick([
        'Apply for PMFME before September deadline — 92% match',
        'Your export readiness score improved 12% this month',
        '3 new buyers in Pune match your product profile',
        'Complete Legal & Compliance module to boost health score',
        'Consider cold chain subsidy — eligible based on your sector',
        'Revenue trend suggests Q3 target achievable with 8% growth',
        'Peer benchmark: your margin is 4% above sector average',
        'Schedule GST filing before July 20 to avoid penalty',
      ], i),
      confidence: `${70 + (i % 28)}%`,
      category: pick(sectors, i),
      actionable: i % 3 !== 0,
    })),
  };
}

export const entrepreneur = buildEntrepreneurData({
  name: 'Priya Sharma',
  business: 'GreenHarvest Organics Pvt. Ltd.',
  location: 'Pune, Maharashtra',
  sector: 'Agriculture & Food Processing',
  stage: 'Growth',
  language: 'English / Marathi',
  avatar: 'PS',
  healthScore: 78,
  healthTrend: +5,
});
