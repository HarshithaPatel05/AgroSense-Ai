import { supabase } from "../lib/supabase";

export const streamAIResponse = async (
  prompt: string, 
  callback: (text: string) => void,
  history: { role: string; text: string }[] = []
) => {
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
        body: JSON.stringify({ prompt, history }),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch AI response');
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullText = "";

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        fullText += chunk;
        callback(fullText);
      }
    }
    
    return fullText;
  } catch (error) {
    console.error("AI Streaming Error:", error);
    throw error;
  }
};

export const analyzeCropImage = async (imageBase64: string) => {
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
          image: imageBase64,
          mode: 'vision_analysis',
          prompt: "Analyze this crop leaf image for diseases. Provide disease name, confidence, and treatment suggestions." 
        }),
      }
    );

    if (!response.ok) throw new Error('Failed to analyze image');
    return await response.json();
  } catch (error) {
    console.error("AI Vision Error:", error);
    throw error;
  }
};
