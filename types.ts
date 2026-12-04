export interface FinancialMetric {
  year: string;
  revenue: string;
  profit: string; // or Net Income
  users?: string;
}

export interface ValuationPoint {
  year: string;
  amount: string;
  round: string;
}

export interface MarketingStrategy {
  organic: string;
  paidAds: string;
  viralMechanics: string;
  platformFocus: string[];
}

export interface CompanyData {
  id: string;
  name: string;
  logoInitial: string;
  industry: string;
  founded: string;
  marketGap: string;
  solution: string;
  history: string;
  growthStrategy: string;
  marketing: MarketingStrategy;
  funding: string;
  revenueModel: string;
  competitors: string[];
  keySuccessFactor: string;
  location:string,
  // New Fields
  category: 'B2B' | 'B2C' | 'Marketplace' | 'SaaS' | 'Fintech' | 'AI' | 'Hardware' | 'Social' | 'E-commerce' | 'Other';
  financials?: FinancialMetric[];
  valuationHistory?: ValuationPoint[];
  techStack?: string[];
  employeeCount?: string;
  headquarters?: string;
  // Deep Dive Fields
  pivotDecisions?: string[];
  growthTimeline?: string[];
  strengths?: string[];
  weaknesses?: string[];
  lessonsForFounders?: string[];
  modernFocus2026?: string;
}

export interface GuideStep {
  id: string;
  title: string;
  description: string;
  category: 'Ideation' | 'Validation' | 'Legal' | 'Funding' | 'Growth';
  icon: string;
  checklist: string[];
}

export interface FounderProfile {
  id: string;
  name: string;
  companyId: string;
  role: string;
  bio: string;
  social: {
    twitter?: string;
    linkedin?: string;
    website?: string;
    blog?: string;
  };
  quote: string;
  // New Rich Data Fields
  logoInitial?: string;
  born?: string;
  nationality?: string;
  education?: string[];
  earlyCareer?: string[];
  joinedCompany?: string;
  careerTimeline?: string[];
  keyTransformation?: string;
  growthMetrics?: {
    revenueGrowth?: string;
    recurringRevenue?: string;
    marketCap?: string;
    aiMilestones?: string;
    arrGrowth?: string;
    [key: string]: string | undefined;
  };
  leadershipStyle?: string;
  notableQuotes?: string[];
  awardsRecognition?: string[];
  netWorthEstimate?: string;
  strengths?: string[];
  weaknessesChallenges?: string[];
  keySuccessFactor?: string;
  lessonsForFounders?: string[];
  modernFocus2026?: string;
}

export interface MarketingIdea {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Content' | 'Viral' | 'Organic' | 'Paid' | 'Sales' | 'Hybrid' | 'Offline' | 'Traditional';
  difficulty: 'Low' | 'Medium' | 'High';
  impact: 'Low' | 'Medium' | 'High';
  examples: string[];
  businessCategories: string[];  // e.g. ['Restaurants', 'Local Services', 'E-commerce']
  channelType: 'Digital' | 'Offline' | 'Hybrid' | 'Traditional';
  isOfflineHeavy?: boolean;     // true for mostly non-digital tactics
  whenToUse?: string;
  implementationSteps?: string[];
  requiredToolsResources?: string[];
  metricsToTrack?: string[];
  potentialRisks?: string[];
  relevance2026?: string;
  estimatedTimeToResults?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
