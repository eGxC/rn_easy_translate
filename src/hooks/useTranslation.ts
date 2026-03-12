import { useCallback } from 'react';
import { useTranslationStore } from '../store/useTranslationStore';
import * as translationService from '../services/translationService';

/**
 * Custom hook for translation operations
 * Provides easy access to translation functionality
 */
export const useTranslation = () => {
  const store = useTranslationStore();

  const translate = useCallback(
    async (text: string, source: string, target: string) => {
      try {
        const result = await translationService.translateText(text, source, target);
        return result;
      } catch (error) {
        console.error('Translation hook error:', error);
        throw error;
      }
    },
    []
  );

  const translateVoice = useCallback(
    async (audioPath: string, source: string, target: string) => {
      try {
        const result = await translationService.translateVoice(audioPath, source, target);
        return result;
      } catch (error) {
        console.error('Voice translation hook error:', error);
        throw error;
      }
    },
    []
  );

  const translateImage = useCallback(
    async (imagePath: string, source: string, target: string) => {
      try {
        const result = await translationService.translateImage(imagePath, source, target);
        return result;
      } catch (error) {
        console.error('Image translation hook error:', error);
        throw error;
      }
    },
    []
  );

  const swapLanguages = useCallback(() => {
    translationService.swapLanguages();
  }, []);

  const setSourceLanguage = useCallback((lang: string) => {
    translationService.setSourceLanguage(lang);
  }, []);

  const setTargetLanguage = useCallback((lang: string) => {
    translationService.setTargetLanguage(lang);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    translationService.toggleFavorite(id);
  }, []);

  const deleteFromHistory = useCallback((id: string) => {
    translationService.deleteFromHistory(id);
  }, []);

  const clearHistory = useCallback(() => {
    translationService.clearTranslationHistory();
  }, []);

  return {
    // State
    sourceLanguage: store.sourceLanguage,
    targetLanguage: store.targetLanguage,
    sourceText: store.sourceText,
    translatedText: store.translatedText,
    isTranslating: store.isTranslating,
    history: store.history,

    // Actions
    translate,
    translateVoice,
    translateImage,
    swapLanguages,
    setSourceLanguage,
    setTargetLanguage,
    toggleFavorite,
    deleteFromHistory,
    clearHistory,
  };
};
