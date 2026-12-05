
import { supabase } from './supabase';
import { CompanyData } from '../types';

async function callGemini(action: string, payload: Record<string, unknown>): Promise<string> {
  const { data, error } = await supabase.functions.invoke('gemini-proxy', {
    body: { action, ...payload },
  });

  if (error) {
    console.error('Gemini function error:', error);
    throw new Error(error.message || 'Unable to connect to AI service.');
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data?.text || 'No response was generated.';
}

export const generateStartupAdvice = async (
  query: string,
  context?: string
): Promise<string> => {
  try {
    return await callGemini('startup-advice', { query, context });
  } catch (error) {
    console.error('Startup Advice Error:', error);
    return 'Unable to generate startup advice. Please try again.';
  }
};

export const analyzeCompanyWithAI = async (
  company: CompanyData
): Promise<string> => {
  try {
    return await callGemini('company-analysis', { company });
  } catch (error) {
    console.error('Company Analysis Error:', error);
    return 'Unable to complete company analysis. Please try again.';
  }
};

export const generateLaunchPlan = async (
  name: string,
  industry: string,
  description: string,
  competitors: string[],
  economics: { price: string; frequency: string }
): Promise<string> => {
  try {
    return await callGemini('launch-plan', {
      name,
      industry,
      description,
      competitors,
      economics,
    });
  } catch (error) {
    console.error('Launch Plan Error:', error);
    return 'Unable to generate launch plan. Please try again.';
  }
};
