import { useState } from 'react';
import { streamAIResponse } from '../services/aiService';

export const useAI = () => {
  const [isStreaming, setIsStreaming] = useState(false);

  const sendMessage = async (
    prompt: string, 
    onUpdate: (text: string) => void,
    onComplete: (text: string) => void,
    history: { role: string; text: string }[] = []
  ) => {
    setIsStreaming(true);
    try {
      const fullText = await streamAIResponse(prompt, onUpdate, history);
      onComplete(fullText);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsStreaming(false);
    }
  };

  return { sendMessage, isStreaming };
};
