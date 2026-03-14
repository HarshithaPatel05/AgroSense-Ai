import { supabase } from "../lib/supabase";

export const getMarketIntelligence = async (cropName: string) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-copilot`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ 
          mode: 'market_analytics',
          crop: cropName,
          prompt: `Analyze market trends for ${cropName}. Provide price prediction for next 30 days, confidence score, market demand trends, and a sell/hold recommendation.` 
        }),
      }
    );

    if (!response.ok) throw new Error('Failed to fetch market insights');
    return await response.json();
  } catch (error) {
    console.error("Market Analytics Error:", error);
    throw error;
  }
};

export const predictYield = async (data: { crop: string, area: string, location: string }) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-copilot`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ 
          mode: 'yield_prediction',
          ...data,
          prompt: `Estimate harvest output for ${data.area} of ${data.crop} in ${data.location}. Include expected yield, estimated harvest date, and risk factors.` 
        }),
      }
    );

    if (!response.ok) throw new Error('Failed to predict yield');
    return await response.json();
  } catch (error) {
    console.error("Yield Prediction Error:", error);
    throw error;
  }
};
