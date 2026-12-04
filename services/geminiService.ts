import { GoogleGenAI } from "@google/genai";
import { CompanyData } from '../types';

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: 'AIzaSyAgmG0iCYVKOJDrBijM3F6VDEU2_Thv1nA' });
  }
  return ai;
};

export const generateStartupAdvice = async (
  query: string,
  context?: string
): Promise<string> => {
  const client = getAI();
  if (!client) return "API Key not configured. Please check your environment settings.";

  const systemInstruction = `
    You are an elite Startup Advisor and Venture Capital Consultant. 
    Your goal is to provide actionable, data-driven, and strategic advice to founders.
    
    Tone: Professional, encouraging, but realistic and critical when necessary.
    
    If the user asks about specific companies, analyze their history and strategies.
    If the user asks about their own idea, use frameworks like SWOT, Lean Canvas, or Blue Ocean Strategy to give feedback.
    
    Keep responses concise and formatted with markdown (bullet points, bold text).
  `;

  try {
    const prompt = context
      ? `Context: ${context}\n\nUser Question: ${query}`
      : query;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while processing your request. Please try again.";
  }
};

export const analyzeCompanyWithAI = async (company: CompanyData): Promise<string> => {
  const client = getAI();
  if (!client) return "API Key not configured.";

  const prompt = `
    Analyze the startup strategy for ${company.name}.
    
    Data provided:
    - Industry: ${company.industry}
    - Market Gap: ${company.marketGap}
    - Growth Strategy: ${company.growthStrategy}
    - Key Success Factor: ${company.keySuccessFactor}
    
    Please provide a "Modern Application" analysis:
    1. How would this strategy differ if started today in ${new Date().getFullYear()}?
    2. What are the current threats to this business model?
    3. One actionable takeaway for a new founder in this space.
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to complete analysis.";
  }
};

export const generateLaunchPlan = async (
  name: string,
  industry: string,
  description: string,
  competitors: string[],
  economics: { price: string; frequency: string }
): Promise<string> => {
  const client = getAI();
  if (!client) return "API Key not configured.";

  const prompt = `
    I am launching a startup called "${name}" in the "${industry}" space.
    
    My Idea/Problem: "${description}"
    
    Economic Model:
    - Price Point: ${economics.price}
    - Frequency of Use: ${economics.frequency}
    
    Potential Competitors identified: ${competitors.join(', ') || "None explicitly matched"}.
    
    Please generate a 2026 Strategic Launch Plan. 
    
    CRITICAL FRAMEWORKS TO APPLY:
    1. **Painkiller vs. Vitamin Test**: Explicitly categorize this idea. Is it a "Painkiller" (solving a $10k problem) or a "Vitamin" (nice-to-have)? Be critical.
    2. **Generative Engine Optimization (GEO)**: Since search is moving to AI, how can this company become a "citation" in ChatGPT/Gemini answers?
    3. **White Space Analysis**: The user selected ${economics.price} price and ${economics.frequency} frequency. Evaluate if this economic zone is viable or a "Dead Zone".
    
    OUTPUT FORMAT:
    Use Markdown. Include sections for:
    - **verdict**: (Painkiller or Vitamin) & Why.
    - **differentiation**: How to beat competitors.
    - **geo_strategy**: Specific content strategy to rank in AI results.
    - **mvp_features**: Top 3 features.
    - **risk_analysis**: Major pitfall.
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Plan generation failed.";
  } catch (error) {
    console.error("Launch Plan Error:", error);
    return "Unable to generate launch plan.";
  }
};