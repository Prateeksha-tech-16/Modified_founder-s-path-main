import { GuideStep } from '../types';

export const STARTUP_GUIDE: GuideStep[] = [
  {
    id: '1',
    title: 'Identify a Problem',
    description: 'Successful startups begin with a painful problem, not a solution. Look for inefficiencies, high costs, or poor user experiences. The best problems are "hair on fire" problems—ones that users are already trying to solve with hacked-together solutions.',
    category: 'Ideation',
    icon: '💡',
    checklist: [
      'Write down 10 problems you face daily in your personal or professional life.',
      'Interview 5 potential users about their challenges. Ask "Tell me about the last time you..."',
      'Research existing solutions (Competitor Analysis). Look for 1-star reviews to find gaps.',
      'Define the "Why Now?" (Market timing). What technological or cultural shift makes this possible now?',
      'Determine if this is a "Vitamin" (nice to have) or a "Painkiller" (must have).'
    ]
  },
  {
    id: '2',
    title: 'Market Validation',
    description: 'Before writing a single line of code, prove that people want this. Save time and money by validating demand. Validation means getting a commitment (time, reputation, or money), not just a compliment.',
    category: 'Validation',
    icon: '✅',
    checklist: [
      'Create a simple Landing Page with a value proposition and a waitlist form.',
      'Run $50-$100 of Google/Meta ads to test click-through rates and signups.',
      'Conduct "Mom Test" interviews (don\'t ask supportive friends, ask strangers and focus on their past behavior).',
      'Pre-sell the product if possible. Can you get a Letter of Intent (LOI) or a pre-order?',
      'Analyze search volume for the problem using tools like Google Trends or SEMrush.'
    ]
  },
  {
    id: '3',
    title: 'MVP Development',
    description: 'Build the Minimum Viable Product. It should be embarrassing but functional. The goal is to learn, not to scale. Focus on the single feature that solves the core problem.',
    category: 'Ideation',
    icon: '🛠️',
    checklist: [
      'Define the core value proposition. What is the ONE thing it must do?',
      'Cut 50% of the features you think you need. If it\'s not essential, it\'s a distraction.',
      'Choose a tech stack you know well (don\'t learn new tech just for this unless necessary).',
      'Launch to your waitlist manually. Do things that don\'t scale (e.g., manual onboarding).',
      'Set up basic analytics to track usage (not just signups).'
    ]
  },
  {
    id: '4',
    title: 'Legal & Incorporation',
    description: 'Set up the legal entity to protect yourself and accept investment. Do this properly to avoid "debt" later, but don\'t over-optimize too early.',
    category: 'Legal',
    icon: '⚖️',
    checklist: [
      'Choose entity type (C-Corp is standard for venture-backed startups; LLC for lifestyle businesses).',
      'Register in Delaware (standard for US startups due to established case law).',
      'Get an EIN (Tax ID) from the IRS.',
      'Set up a business bank account. Keep personal and business finances strictly separate.',
      'Sign Founder IP Assignment agreements. The company must own the code, not you personally.',
      'Create a Vesting Schedule for founders (typically 4 years with a 1-year cliff).'
    ]
  },
  {
    id: '5',
    title: 'Go-To-Market (GTM)',
    description: 'How will customers find you? Distribution is often harder than product. You need a strategy to acquire users repeatedly and profitably.',
    category: 'Growth',
    icon: '🚀',
    checklist: [
      'Content Marketing (SEO, Blogs). Write about the problem you solve.',
      'Cold Outreach (LinkedIn, Email). Direct sales for B2B.',
      'Paid Ads (Google Search for intent, Meta for awareness). Start small to test messaging.',
      'Launch on Product Hunt, Hacker News, or relevant subreddits.',
      'Build a viral loop or referral program if applicable.',
      'Collect testimonials and case studies early.'
    ]
  },
  {
    id: '6',
    title: 'Fundraising',
    description: 'Fuel for the fire. Only raise when you have a clear use for the capital (hiring, marketing spend) and have proven some traction. Fundraising is a means to an end, not the goal.',
    category: 'Funding',
    icon: '💰',
    checklist: [
      'Create a Pitch Deck (Problem, Solution, Market, Team, Traction, Ask).',
      'Determine valuation cap (e.g., via SAFE or Convertible Note).',
      'Build a list of target investors (Angels, VCs) who invest in your sector/stage.',
      'Practice your pitch. Get feedback from other founders.',
      'Prepare a data room (legal docs, metrics, financial model).',
      'Understand the terms: Liquidation preference, board seats, pro-rata rights.'
    ]
  },
  {
    id: '7',
    title: 'Scaling & Operations',
    description: 'Transitioning from "doing things that don\'t scale" to building a machine. Hiring, culture, and processes become critical.',
    category: 'Growth',
    icon: '📈',
    checklist: [
      'Define company values and culture early.',
      'Set up an Applicant Tracking System (ATS) for hiring.',
      'Implement OKRs (Objectives and Key Results) or KPIs.',
      'Automate manual processes (Zapier, Make).',
      'Establish a customer support system (Intercom, Zendesk).',
      'Prepare for SOC2 or other compliance if selling to enterprise.'
    ]
  }
];
