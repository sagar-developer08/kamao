// Admin dashboard mock data — ~50 records per section

const INDIAN_STATES = [
  'Maharashtra', 'Uttar Pradesh', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Rajasthan',
  'West Bengal', 'Madhya Pradesh', 'Bihar', 'Andhra Pradesh', 'Telangana', 'Kerala',
  'Punjab', 'Haryana', 'Odisha', 'Assam', 'Jharkhand', 'Chhattisgarh', 'Uttarakhand', 'Himachal Pradesh',
];

const DISTRICTS = [
  'Pune', 'Mumbai', 'Nagpur', 'Bangalore Urban', 'Mysuru', 'Chennai', 'Coimbatore',
  'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Varanasi', 'Kolkata', 'Howrah',
  'Patna', 'Ranchi', 'Bhubaneswar', 'Indore', 'Bhopal', 'Hyderabad', 'Visakhapatnam',
  'Kochi', 'Thiruvananthapuram', 'Chandigarh', 'Gurugram', 'Noida', 'Dehradun', 'Shimla',
  'Guwahati', 'Raipur', 'Jodhpur', 'Udaipur', 'Agra', 'Meerut', 'Nashik', 'Thane',
  'Vadodara', 'Rajkot', 'Madurai', 'Trichy', 'Salem', 'Mangalore', 'Hubli', 'Belgaum',
  'Amritsar', 'Ludhiana', 'Faridabad', 'Panaji', 'Shillong',
];

const SECTORS = [
  'Agriculture', 'Manufacturing', 'Services', 'Retail & Trade', 'Technology',
  'Handicrafts', 'Food Processing', 'Textiles', 'Healthcare', 'Education',
  'Construction', 'Transport & Logistics', 'Hospitality', 'Renewable Energy', 'Pharmaceuticals',
];

const SCHEMES = [
  'MUDRA', 'Stand-Up India', 'PMFME', 'CGTMSE', 'PMEGP', 'ASPIRE', 'SFURTI',
  'ZED Certification', 'Credit Guarantee', 'NABARD Agri', 'SIDBI Growth', 'TEQIP',
  'Marketing Assistance', 'Technology Upgradation', 'Solar Subsidy', 'Cold Chain',
  'Organic Certification', 'Export Promotion', 'PM Vishwakarma', 'Startup India Seed Fund',
];

const FIRST_NAMES = ['Amit', 'Priya', 'Sunita', 'Rahul', 'Kavitha', 'Mohammed', 'Anita', 'Vikram', 'Neha', 'Rajesh', 'Deepa', 'Sanjay', 'Meena', 'Arun', 'Lakshmi', 'Suresh', 'Pooja', 'Ravi', 'Geeta', 'Manoj'];
const LAST_NAMES = ['Sharma', 'Verma', 'Devi', 'Mehta', 'Reddy', 'Ali', 'Patel', 'Singh', 'Kumar', 'Nair', 'Iyer', 'Gupta', 'Joshi', 'Desai', 'Kulkarni', 'Rao', 'Menon', 'Chopra', 'Malhotra', 'Das'];
const BUSINESSES = ['GreenHarvest Organics', 'TechFix Solutions', 'Shree Handicrafts', 'Mehta Textiles', 'Kovai Foods', 'Ali Traders', 'Bengal Crafts', 'Jaipur Gems', 'Pune Pharma', 'Delhi Digital', 'Chennai Auto Parts', 'Kerala Spices', 'Gujarat Ceramics', 'UP Agro Tools', 'MP Woodworks'];
const BUYERS = ['Reliance Retail', 'Amazon India', 'BigBasket', 'DMart', 'Apollo Hospitals', 'ITC', 'Tata Motors', 'Flipkart', 'Metro Cash', 'Defence Canteen', 'IRCTC', 'Export Hub Dubai', 'Singapore Traders', 'UAE Food Imports', 'Hospital Chain'];
const MODULES = [
  'Business Fundamentals', 'Financial Management', 'Marketing & Sales', 'Legal & Compliance',
  'Export & International Trade', 'Digital Transformation', 'GST for MSMEs', 'Tax Compliance',
  'Bookkeeping Basics', 'E-Commerce Setup', 'Food Safety Standards', 'HACCP Introduction',
  'Export Documentation', 'Fundraising Essentials', 'Business Plan Writing', 'AI for Business',
  'Supply Chain Basics', 'Quality Management', 'Labour Law Compliance', 'Women Entrepreneurship',
  'Rural Business Models', 'Franchise Development', 'Brand Building', 'Risk Management',
  'Government Schemes Guide', 'Udyam Registration', 'Digital Payments', 'Product Development',
  'Lean Operations', 'Customer Service Excellence', 'Cybersecurity Basics', 'Cloud Accounting',
  'Intellectual Property', 'Contract Law Basics', 'Environmental Compliance', 'Leadership Skills',
  'Negotiation Skills', 'Social Media Marketing', 'Inventory Management', 'Pricing Strategy',
  'Pitch Deck Creation', 'Investor Relations', 'Sustainability Practices', 'Export Incoterms',
  'Customs Clearance', 'Letter of Credit', 'Data Analytics Intro', 'Voice of Customer',
  'Six Sigma Basics', 'Organic Certification Process',
];

const PROGRAMMES = [
  'Digital MSME Enablement', 'Women Entrepreneurship Drive', 'Rural Enterprise Accelerator',
  'Export Readiness Initiative', 'Green Business Programme', 'Startup Incubation Cohort',
  'Handicraft Export Boost', 'Agri-Business Accelerator', 'Tech MSME Lab', 'Food Processing Hub',
  'Textile Cluster Development', 'Pharma MSME Support', 'Construction Skills Programme',
  'Tourism MSME Enablement', 'Renewable Energy Startup', 'One District One Product',
  'SC/ST Entrepreneur Scheme', 'North-East Business Drive', 'Coastal Economy Programme', 'Himalayan Enterprise',
];

const ACTIONS = [
  'Completed Export Readiness module', 'Applied for PMFME scheme', 'Scheduled mentor session',
  'Uploaded business plan', 'Achieved Business Health Score 80+', 'Registered for training',
  'Submitted GST documents', 'Completed Financial Management module', 'Booked funding consultation',
  'Updated Udyam registration', 'Joined market linkage programme', 'Earned certificate',
  'Completed AI chat session', 'Uploaded OCR documents', 'Applied for MUDRA loan',
];

const CHANNELS = ['Web Portal', 'Mobile App', 'Voice Assistant', 'WhatsApp Bot', 'SMS Gateway', 'Kiosk Centre'];
const SESSION_TYPES = ['Learning Modules', 'Scheme Applications', 'AI Chat Assistance', 'Document Upload/OCR', 'Mentor Sessions', 'Dashboard & Reports', 'Training Webinars', 'Funding Applications'];

function pick(arr, i) { return arr[i % arr.length]; }
function dateOffset(days) {
  const d = new Date('2026-07-10');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function buildAdminStats() {
  return {
    totalUsers: 12450,
    activeUsers: 8320,
    newRegistrations: 342,
    learningCompletionRate: 58,
    avgHealthScore: 71,
    fundingFacilitated: 45.2,
    marketLinkages: 1280,
    schemeApplications: 3890,
    programmeImpactScore: 82,

    userEngagement: [
      { month: 'Jan', users: 6200, sessions: 18400, completions: 890 },
      { month: 'Feb', users: 6800, sessions: 21200, completions: 1020 },
      { month: 'Mar', users: 7100, sessions: 22800, completions: 1150 },
      { month: 'Apr', users: 7500, sessions: 24500, completions: 1280 },
      { month: 'May', users: 7900, sessions: 26100, completions: 1390 },
      { month: 'Jun', users: 8320, sessions: 28400, completions: 1520 },
      { month: 'Jul', users: 8480, sessions: 29200, completions: 1580 },
    ],

    geographicCoverage: INDIAN_STATES.map((state, i) => ({
      state,
      users: Math.floor(400 + (12450 - i * 480) / INDIAN_STATES.length + (i * 37) % 200),
      percentage: Math.round((400 + (i * 37) % 200) / 124.5 * 10) / 10,
    })).slice(0, 20),

    sectorAnalysis: Array.from({ length: 50 }, (_, i) => ({
      sector: i < SECTORS.length ? SECTORS[i] : `${pick(SECTORS, i)} (${['North', 'South', 'East', 'West', 'Central'][i % 5]})`,
      count: Math.floor(200 + (i * 173) % 2100),
      growth: 4 + (i * 3) % 22,
    })),

    genderDisaggregated: [
      { category: 'Women Entrepreneurs', count: 4980, percentage: 40, funding: 18.5 },
      { category: 'Men Entrepreneurs', count: 6720, percentage: 54, funding: 22.1 },
      { category: 'Other / Not Specified', count: 750, percentage: 6, funding: 4.6 },
    ],

    businessPerformance: [
      { metric: 'Avg Revenue Growth', value: '18%', trend: '+3%' },
      { metric: 'Jobs Created', value: '4,280', trend: '+520' },
      { metric: 'Business Survival Rate', value: '76%', trend: '+2%' },
      { metric: 'Export Enablement', value: '340', trend: '+45' },
    ],

    engagementMetrics: {
      dailyActiveUsers: 2840,
      weeklyActiveUsers: 6120,
      avgSessionDuration: '12m 34s',
      avgSessionsPerUser: 3.4,
      retentionRate: 68,
      bounceRate: 22,
      newUsersThisWeek: 89,
    },

    recentActivities: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      user: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i + 3)}`,
      action: pick(ACTIONS, i),
      time: pick(['2 min ago', '5 min ago', '12 min ago', '28 min ago', '45 min ago', '1 hr ago', '2 hrs ago', 'Yesterday'], i),
      state: pick(INDIAN_STATES, i),
      type: pick(['learning', 'scheme', 'mentor', 'funding', 'compliance', 'market'], i),
    })),

    engagementByState: DISTRICTS.map((district, i) => ({
      state: district,
      region: pick(INDIAN_STATES, i),
      activeUsers: 120 + (i * 47) % 480,
      sessions: 360 + (i * 89) % 1400,
      avgDuration: `${10 + (i % 8)}m ${10 + (i * 3) % 50}s`,
      retention: 55 + (i % 25),
      trend: `+${2 + (i % 10)}%`,
    })),

    topEngagedUsers: Array.from({ length: 50 }, (_, i) => ({
      rank: i + 1,
      name: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i + 5)}`,
      business: pick(BUSINESSES, i),
      state: pick(INDIAN_STATES, i),
      sessions: 50 - (i % 45),
      modules: 15 - (i % 14),
      lastActive: pick(['2 min ago', '15 min ago', '1 hr ago', '3 hrs ago', 'Yesterday'], i),
      score: 95 - (i % 30),
    })),

    engagementByChannel: CHANNELS.concat(Array.from({ length: 44 }, (_, i) => `${pick(CHANNELS, i)} Partner ${Math.floor(i / 6) + 1}`)).slice(0, 50).map((channel, i) => ({
      channel,
      users: 80 + (i * 97) % 5200,
      sessions: 200 + (i * 211) % 16800,
      percentage: Math.max(1, Math.round(100 / (i + 2))),
    })),

    sessionBreakdown: SESSION_TYPES.map((type, i) => ({
      type,
      sessions: 800 + (i * 1400) % 12000,
      percentage: [42, 20, 15, 11, 7, 5, 4, 3][i] || 2,
      avgTime: `${4 + (i % 20)}m`,
    })),

    engagementDailyLog: Array.from({ length: 50 }, (_, i) => ({
      id: `ENG-${1000 + i}`,
      date: dateOffset(-i),
      activeUsers: 2400 + (i * 17) % 600,
      newUsers: 20 + (i * 3) % 45,
      sessions: 8200 + (i * 113) % 4000,
      avgDuration: `${11 + (i % 6)}m ${(i * 7) % 60}s`,
      bounceRate: `${18 + (i % 12)}%`,
    })),

    moduleStats: MODULES.map((module, i) => {
      const enrolled = 800 + (i * 97) % 3200;
      const completed = Math.floor(enrolled * (0.35 + (i % 55) / 100));
      return {
        module,
        enrolled,
        completed,
        inProgress: enrolled - completed,
        rate: Math.round((completed / enrolled) * 100),
        avgDays: (3 + (i % 8) + (i % 10) / 10).toFixed(1),
        category: pick(SECTORS, i),
      };
    }),

    learningByState: DISTRICTS.map((district, i) => {
      const enrolled = 200 + (i * 67) % 900;
      const completed = Math.floor(enrolled * (0.45 + (i % 40) / 100));
      return {
        state: district,
        region: pick(INDIAN_STATES, i),
        enrolled,
        completed,
        rate: Math.round((completed / enrolled) * 100),
      };
    }),

    learningEnrollments: Array.from({ length: 50 }, (_, i) => ({
      id: `LRN-${2000 + i}`,
      user: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i)}`,
      module: pick(MODULES, i),
      enrolled: dateOffset(-30 - i),
      progress: (i * 7) % 100,
      status: pick(['Completed', 'In Progress', 'Not Started', 'Dropped'], i),
      score: i % 3 === 0 ? `${65 + (i % 35)}%` : '—',
    })),

    performanceBySector: Array.from({ length: 50 }, (_, i) => ({
      sector: i < SECTORS.length ? SECTORS[i] : `${pick(SECTORS, i)} Cluster ${Math.floor(i / 15) + 1}`,
      avgRevenue: `₹${8 + (i * 3) % 42}.${(i * 7) % 10}L`,
      growth: `${8 + (i * 2) % 22}%`,
      jobsCreated: 180 + (i * 89) % 1240,
      survivalRate: 62 + (i % 22),
      healthScore: 58 + (i % 26),
      exportRate: 4 + (i * 3) % 36,
      formalization: 38 + (i % 52),
    })),

    performanceTrend: [
      { quarter: 'Q1 2025', revenue: 12, jobs: 820, survival: 70, healthScore: 64, formalized: 2100, exports: 180 },
      { quarter: 'Q2 2025', revenue: 14, jobs: 980, survival: 72, healthScore: 66, formalized: 2340, exports: 210 },
      { quarter: 'Q3 2025', revenue: 15, jobs: 1120, survival: 73, healthScore: 68, formalized: 2580, exports: 250 },
      { quarter: 'Q4 2025', revenue: 16, jobs: 1280, survival: 74, healthScore: 69, formalized: 2820, exports: 290 },
      { quarter: 'Q1 2026', revenue: 17, jobs: 1420, survival: 75, healthScore: 70, formalized: 3020, exports: 320 },
      { quarter: 'Q2 2026', revenue: 18, jobs: 1580, survival: 76, healthScore: 71, formalized: 3280, exports: 340 },
    ],

    performanceByState: DISTRICTS.map((district, i) => ({
      state: district,
      region: pick(INDIAN_STATES, i),
      businesses: 80 + (i * 43) % 2840,
      avgRevenue: `₹${10 + (i * 2) % 38}.${i % 10}L`,
      growth: `${9 + (i % 18)}%`,
      healthScore: 58 + (i % 24),
      jobs: 40 + (i * 19) % 980,
      survival: 62 + (i % 20),
      topSector: pick(SECTORS, i),
    })),

    performanceByStage: [
      { stage: 'Idea / Pre-Launch', count: 2180, avgRevenue: '₹2.4L', survival: 52, healthScore: 48, fundingAccess: 28 },
      { stage: 'Early Stage (0–2 yrs)', count: 3420, avgRevenue: '₹8.6L', survival: 64, healthScore: 58, fundingAccess: 42 },
      { stage: 'Growth (2–5 yrs)', count: 3890, avgRevenue: '₹22.4L', survival: 76, healthScore: 72, fundingAccess: 68 },
      { stage: 'Established (5+ yrs)', count: 2960, avgRevenue: '₹48.2L', survival: 86, healthScore: 82, fundingAccess: 74 },
    ],

    topPerformingBusinesses: Array.from({ length: 50 }, (_, i) => ({
      rank: i + 1,
      name: pick(BUSINESSES, i) + (i > 14 ? ` ${Math.floor(i / 15)}` : ''),
      owner: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i)}`,
      sector: pick(SECTORS, i),
      state: pick(INDIAN_STATES, i),
      revenue: i < 5 ? `₹${2.4 - i * 0.3}Cr` : i < 15 ? `₹${180 - i * 8}L` : `₹${90 - (i % 40)}L`,
      growth: `+${42 - (i % 35)}%`,
      healthScore: 94 - (i % 30),
      jobs: 8 + (i * 3) % 45,
    })),

    monthlyPerformance: [
      { month: 'Jan', revenue: 14.2, newBusinesses: 280, jobsAdded: 120, avgHealth: 69 },
      { month: 'Feb', revenue: 15.1, newBusinesses: 310, jobsAdded: 145, avgHealth: 69 },
      { month: 'Mar', revenue: 15.8, newBusinesses: 290, jobsAdded: 130, avgHealth: 70 },
      { month: 'Apr', revenue: 16.4, newBusinesses: 340, jobsAdded: 168, avgHealth: 70 },
      { month: 'May', revenue: 17.2, newBusinesses: 320, jobsAdded: 155, avgHealth: 71 },
      { month: 'Jun', revenue: 18.0, newBusinesses: 360, jobsAdded: 180, avgHealth: 71 },
    ],

    healthScoreDistribution: [
      { range: '0–40 (Critical)', count: 620, percentage: 5 },
      { range: '41–60 (Needs Support)', count: 2490, percentage: 20 },
      { range: '61–80 (Healthy)', count: 6225, percentage: 50 },
      { range: '81–100 (Excellent)', count: 3115, percentage: 25 },
    ],

    revenueBands: [
      { band: 'Under ₹5L', count: 3860, percentage: 31 },
      { band: '₹5L – ₹15L', count: 4230, percentage: 34 },
      { band: '₹15L – ₹50L', count: 2860, percentage: 23 },
      { band: '₹50L – ₹1Cr', count: 980, percentage: 8 },
      { band: 'Above ₹1Cr', count: 520, percentage: 4 },
    ],

    compliancePerformance: Array.from({ length: 50 }, (_, i) => {
      const total = 4000 + (i * 173) % 9000;
      const compliant = Math.floor(total * (0.45 + (i % 40) / 100));
      return {
        category: pick([
          'GST Registration', 'Udyam Registration', 'FSSAI License', 'Shop & Establishment',
          'Labour Law Compliance', 'Environmental Clearance', 'Fire Safety NOC', 'Trade License',
          'PF/ESI Registration', 'Professional Tax', 'Import Export Code', 'APEDA Registration',
        ], i) + (i > 11 ? ` (${pick(SECTORS, i)})` : ''),
        compliant,
        total,
        rate: Math.round((compliant / total) * 100),
      };
    }),

    fundingByQuarter: [
      { quarter: 'Q1 2025', amount: 6.2, applications: 680, approved: 420 },
      { quarter: 'Q2 2025', amount: 8.4, applications: 820, approved: 540 },
      { quarter: 'Q3 2025', amount: 10.1, applications: 920, approved: 620 },
      { quarter: 'Q4 2025', amount: 12.8, applications: 1040, approved: 720 },
      { quarter: 'Q1 2026', amount: 14.6, applications: 1180, approved: 840 },
      { quarter: 'Q2 2026', amount: 16.2, applications: 1250, approved: 890 },
    ],

    schemeStats: Array.from({ length: 50 }, (_, i) => {
      const scheme = i < SCHEMES.length ? SCHEMES[i] : `${pick(SCHEMES, i)} Batch ${Math.floor(i / 20) + 2}`;
      const applications = 200 + (i * 47) % 1240;
      const approved = Math.floor(applications * (0.55 + (i % 30) / 100));
      return {
        scheme,
        applications,
        approved,
        amount: `₹${(1.2 + (i * 0.8) % 15).toFixed(1)}Cr`,
        ministry: pick(['MSME', 'NABARD', 'SIDBI', 'MoF', 'DPIIT', 'MoCI'], i),
      };
    }),

    fundingByState: DISTRICTS.map((district, i) => ({
      state: district,
      region: pick(INDIAN_STATES, i),
      amount: (0.8 + (i * 0.31) % 12.4).toFixed(1),
      beneficiaries: 20 + (i * 7) % 420,
      schemes: 30 + (i * 11) % 680,
    })),

    fundingDisbursements: Array.from({ length: 50 }, (_, i) => ({
      id: `FND-${3000 + i}`,
      beneficiary: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i)}`,
      business: pick(BUSINESSES, i),
      scheme: pick(SCHEMES, i),
      amount: `₹${2 + (i * 3) % 48}L`,
      state: pick(INDIAN_STATES, i),
      date: dateOffset(-i * 2),
      status: pick(['Disbursed', 'Approved', 'Under Review', 'Pending Docs'], i),
    })),

    linkagesList: Array.from({ length: 50 }, (_, i) => ({
      id: `ML-${1284 - i}`,
      buyer: pick(BUYERS, i),
      seller: pick(BUSINESSES, i),
      sector: pick(SECTORS, i),
      value: `₹${4 + (i * 2) % 48}L/yr`,
      status: pick(['Active', 'Pending', 'Completed', 'Negotiating'], i),
      date: dateOffset(-i * 3),
      state: pick(INDIAN_STATES, i),
    })),

    linkagesByType: [
      { type: 'B2B Domestic', count: 520, percentage: 41 },
      { type: 'E-Commerce', count: 380, percentage: 30 },
      { type: 'Export', count: 220, percentage: 17 },
      { type: 'Institutional', count: 160, percentage: 12 },
    ],

    schemeApplicationsList: Array.from({ length: 50 }, (_, i) => ({
      id: `SA-${3891 - i}`,
      applicant: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i)}`,
      business: pick(BUSINESSES, i),
      scheme: pick(SCHEMES, i),
      amount: `₹${1 + (i * 2) % 40}L`,
      state: pick(INDIAN_STATES, i),
      status: pick(['Under Review', 'Approved', 'Pending Docs', 'Rejected', 'Disbursed'], i),
      date: dateOffset(-i),
    })),

    geographicDistricts: DISTRICTS.map((district, i) => ({
      district,
      state: pick(INDIAN_STATES, i),
      users: 180 + (i * 37) % 920,
      programmes: 4 + (i % 18),
      schemes: 40 + (i * 11) % 210,
      ruralShare: `${35 + (i % 40)}%`,
      activeRate: `${58 + (i % 30)}%`,
    })),

    genderByDistrict: Array.from({ length: 50 }, (_, i) => ({
      district: pick(DISTRICTS, i),
      state: pick(INDIAN_STATES, i),
      women: 80 + (i * 23) % 420,
      men: 120 + (i * 31) % 580,
      womenShare: `${32 + (i % 28)}%`,
      fundingWomen: `₹${(0.4 + (i * 0.15) % 4).toFixed(1)}Cr`,
    })),

    impactMetrics: Array.from({ length: 50 }, (_, i) => ({
      metric: pick([
        'Entrepreneurs Supported', 'Businesses Formalized', 'Women-led Startups', 'Rural Entrepreneurs',
        'Digital Literacy Trained', 'Export-Ready Businesses', 'Mentorship Sessions', 'Scheme Beneficiaries',
        'Market Linkages Created', 'AI Reports Generated', 'Jobs Created', 'Training Completions',
        'Bank Accounts Opened', 'GST Registrations', 'Patents Filed', 'Trademarks Registered',
      ], i) + (i > 15 ? ` (${pick(SECTORS, i)})` : ''),
      value: `${800 + (i * 241) % 12000}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
      target: `${1000 + (i * 263) % 15000}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
      progress: 55 + (i % 45),
    })),

    impactTimeline: [
      { year: '2021', entrepreneurs: 1200, funding: 2.4, jobs: 480, womenLed: 420, rural: 540 },
      { year: '2022', entrepreneurs: 1800, funding: 4.8, jobs: 820, womenLed: 680, rural: 820 },
      { year: '2023', entrepreneurs: 2800, funding: 8.2, jobs: 1200, womenLed: 1120, rural: 1260 },
      { year: '2024', entrepreneurs: 6200, funding: 22.4, jobs: 2800, womenLed: 2480, rural: 2790 },
      { year: '2025', entrepreneurs: 9800, funding: 36.8, jobs: 3800, womenLed: 3920, rural: 4410 },
      { year: '2026', entrepreneurs: 12450, funding: 45.2, jobs: 4280, womenLed: 4980, rural: 5620 },
    ],

    impactByState: DISTRICTS.map((district, i) => ({
      state: district,
      region: pick(INDIAN_STATES, i),
      entrepreneurs: 120 + (i * 53) % 2840,
      jobs: 40 + (i * 19) % 980,
      funding: (0.6 + (i * 0.25) % 12.4).toFixed(1),
      womenLed: 50 + (i * 21) % 1140,
      impactScore: 65 + (i % 22),
    })),

    impactQuarterly: [
      { quarter: 'Q1 2025', newEntrepreneurs: 680, jobs: 320, funding: 6.2, linkages: 180, training: 420 },
      { quarter: 'Q2 2025', newEntrepreneurs: 720, jobs: 380, funding: 8.4, linkages: 210, training: 480 },
      { quarter: 'Q3 2025', newEntrepreneurs: 780, jobs: 420, funding: 10.1, linkages: 240, training: 520 },
      { quarter: 'Q4 2025', newEntrepreneurs: 820, jobs: 460, funding: 12.8, linkages: 280, training: 560 },
      { quarter: 'Q1 2026', newEntrepreneurs: 860, jobs: 490, funding: 14.6, linkages: 310, training: 590 },
      { quarter: 'Q2 2026', newEntrepreneurs: 920, jobs: 520, funding: 16.2, linkages: 340, training: 620 },
    ],

    sdgContributions: [
      { sdg: 'SDG 1: No Poverty', indicator: 'Income uplift for 8,200 households', contribution: 82, status: 'On Track' },
      { sdg: 'SDG 5: Gender Equality', indicator: '4,980 women entrepreneurs supported', contribution: 83, status: 'On Track' },
      { sdg: 'SDG 8: Decent Work', indicator: '4,280 jobs created', contribution: 86, status: 'On Track' },
      { sdg: 'SDG 9: Industry & Innovation', indicator: '340 export-ready MSMEs', contribution: 68, status: 'In Progress' },
      { sdg: 'SDG 10: Reduced Inequalities', indicator: '45% rural entrepreneur share', contribution: 80, status: 'On Track' },
      { sdg: 'SDG 12: Responsible Production', indicator: '620 green business certifications', contribution: 72, status: 'In Progress' },
    ],

    economicImpact: Array.from({ length: 50 }, (_, i) => ({
      metric: pick([
        'Estimated GDP Contribution', 'Tax Revenue Generated', 'Household Income Uplift',
        'Bank Loan Repayment Rate', 'Local Procurement Value', 'Export Earnings',
        'Digital Transaction Volume', 'Insurance Coverage', 'Pension Enrolment',
        'Skill Certifications Issued', 'Patents & IP Created', 'Carbon Reduction (tons)',
      ], i) + (i > 11 ? ` — ${pick(SECTORS, i)}` : ''),
      value: pick(['₹842Cr', '₹68Cr', '₹1.8L avg', '92%', '₹124Cr', '₹38Cr', '₹210Cr', '78%', '4,200', '8,940', '340', '1,280'], i),
      description: pick([
        'Annual economic output from supported MSMEs',
        'Direct & indirect tax contributions',
        'Average annual income increase per entrepreneur',
        'Credit discipline among funded entrepreneurs',
        'MSME-to-MSME business transactions',
        'Revenue from international markets',
        'UPI & digital payment adoption',
        'MSMEs with active insurance policies',
        'Workers enrolled in pension schemes',
      ], i),
    })),

    successStories: Array.from({ length: 50 }, (_, i) => ({
      name: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i)}`,
      business: pick(BUSINESSES, i),
      state: pick(INDIAN_STATES, i),
      story: pick([
        'Scaled revenue 3x with PMFME subsidy and export training.',
        'Connected to major e-commerce platform via market linkage.',
        'Received Stand-Up India loan and expanded to 3 cities.',
        'FSSAI certification led to institutional supply contract.',
        'MUDRA loan enabled cold storage infrastructure.',
        'Export readiness module led to first international order.',
        'Digital marketing training doubled online sales in 6 months.',
        'Women entrepreneurship programme supported franchise launch.',
      ], i),
      impact: `${4 + (i % 40)} jobs · ₹${8 + (i * 3) % 180}L revenue`,
      year: pick(['2023', '2024', '2025', '2026'], i),
      sector: pick(SECTORS, i),
    })),

    impactByProgramme: PROGRAMMES.concat(Array.from({ length: 30 }, (_, i) => `${pick(PROGRAMMES, i)} Cohort ${Math.floor(i / 10) + 2}`)).slice(0, 50).map((programme, i) => ({
      programme,
      participants: 200 + (i * 97) % 5620,
      completion: 45 + (i % 45),
      jobs: 80 + (i * 31) % 1680,
      funding: (0.8 + (i * 0.35) % 12.2).toFixed(1),
      rating: (4.0 + (i % 10) / 10).toFixed(1),
      sector: pick(SECTORS, i),
    })),

    impactHighlights: [
      { title: 'Highest Impact State', value: 'Maharashtra', detail: 'Impact score 86 · 2,840 entrepreneurs' },
      { title: 'Most Jobs Created', value: 'Manufacturing', detail: '1,240 jobs across 2,340 businesses' },
      { title: 'Best Programme Rating', value: 'Startup Incubation', detail: '4.9/5 · 88% completion rate' },
      { title: 'Fastest Growing Cohort', value: 'Q2 2026', detail: '+920 new entrepreneurs · +520 jobs' },
    ],

    adminUsers: Array.from({ length: 50 }, (_, i) => ({
      id: `ADM-${100 + i}`,
      name: `${pick(FIRST_NAMES, i)} ${pick(LAST_NAMES, i + 2)}`,
      role: pick(['Super Admin', 'Programme Manager', 'Data Analyst', 'Regional Coordinator', 'Scheme Officer', 'Training Lead', 'Support Staff'], i),
      email: `${pick(FIRST_NAMES, i).toLowerCase()}.${pick(LAST_NAMES, i).toLowerCase()}@msme.gov.in`,
      state: pick(INDIAN_STATES, i),
      lastLogin: dateOffset(-(i % 14)) + ` ${8 + (i % 10)}:${(i * 7) % 60}${i % 2 ? '0' : '5'}`,
      status: i % 9 === 0 ? 'Inactive' : 'Active',
    })),

    platformAlerts: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      alert: pick([
        'Unusual login spike detected in Maharashtra',
        'Scheme application backlog exceeding threshold',
        'Learning completion rate dropped in district',
        'Funding disbursement delay reported',
        'New user registration surge',
        'Compliance deadline cluster in Q3',
        'Server response time elevated',
        'Export linkage milestone achieved',
      ], i),
      severity: pick(['Info', 'Warning', 'Critical'], i),
      time: pick(['5 min ago', '1 hr ago', 'Today', 'Yesterday'], i),
      resolved: i % 4 === 0,
    })),
  };
}

export const adminStats = buildAdminStats();
