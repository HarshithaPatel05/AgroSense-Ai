import { useState, useEffect, useCallback } from 'react';
import { createSpeechRecognizer, speakText, getAvailableVoices } from '../utils/voiceUtils';

export const useVoice = (lang: string = 'en-US') => {
  const [isListening, setIsListening] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [autoRead, setAutoRead] = useState(false);

  useEffect(() => {
    const updateVoices = () => {
      const v = getAvailableVoices();
      setVoices(v);
      if (v.length > 0 && !selectedVoice) {
        setSelectedVoice(v[0].name);
      }
    };
    
    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }, [selectedVoice]);

  const startListening = useCallback((onResult: (text: string) => void) => {
    const recognition = createSpeechRecognizer(
      lang,
      (text) => {
        onResult(text);
        setIsListening(false);
      },
      () => setIsListening(false)
    );

    if (recognition) {
      setIsListening(true);
      recognition.start();
    }
  }, [lang]);

  const speak = useCallback((text: string, overrideLang?: string) => {
    speakText(text, selectedVoice, overrideLang || lang);
  }, [selectedVoice, lang]);

  return {
    isListening,
    startListening,
    speak,
    voices,
    selectedVoice,
    setSelectedVoice,
    autoRead,
    setAutoRead
  };
};
