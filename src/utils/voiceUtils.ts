export const cleanTextForSpeech = (text: string): string => {
  // Remove markdown formatting
  let cleaned = text
    .replace(/[*#_`]/g, '')
    .replace(/\[.*?\]\(.*?\)/g, '')
    .replace(/#{1,6}\s?/g, '');
  
  // Strip emojis
  cleaned = cleaned.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
  
  return cleaned.trim();
};

export const getAvailableVoices = (): SpeechSynthesisVoice[] => {
  return window.speechSynthesis.getVoices();
};

export const speakText = (
  text: string, 
  voiceName?: string, 
  lang: string = 'en-US',
  onEnd?: () => void
) => {
  const synthesis = window.speechSynthesis;
  synthesis.cancel(); // Stop any current speech

  const cleaned = cleanTextForSpeech(text);
  const utterance = new SpeechSynthesisUtterance(cleaned);
  
  const voices = getAvailableVoices();
  if (voiceName) {
    const selectedVoice = voices.find(v => v.name === voiceName);
    if (selectedVoice) utterance.voice = selectedVoice;
  }
  
  utterance.lang = lang;
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  
  if (onEnd) utterance.onend = onEnd;
  
  synthesis.speak(utterance);
};

export const createSpeechRecognizer = (
  lang: string = 'en-US',
  onResult: (text: string) => void,
  onEnd: () => void
) => {
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    console.error("Speech Recognition not supported in this browser.");
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = lang;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onend = onEnd;
  recognition.onerror = (event: any) => {
    console.error("Speech recognition error:", event.error);
    onEnd();
  };

  return recognition;
};
