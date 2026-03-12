import { useTranslationStore } from '../store/useTranslationStore';
import type { TranslationRequest, TranslationResponse } from '../types';

/**
 * Translation Service - Handles all translation operations
 * Acts as a bridge between screens and the translation store
 */

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const API_TIMEOUT = 30000; // 30 seconds

/**
 * Translate text content
 * @param text - Text to translate
 * @param sourceLang - Source language code
 * @param targetLang - Target language code
 * @returns Translated text
 */
export const translateText = async (
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> => {
  if (!text.trim()) {
    throw new Error('Text cannot be empty');
  }

  try {
    // Use store's translate method
    await useTranslationStore.getState().translate(text, sourceLang, targetLang);
    const { translatedText } = useTranslationStore.getState();
    return translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    throw new Error('Translation failed. Please try again.');
  }
};

/**
 * Translate voice/speech
 * @param audioPath - Path to audio file
 * @param sourceLang - Source language code
 * @param targetLang - Target language code
 * @returns Translated text
 */
export const translateVoice = async (
  audioPath: string,
  sourceLang: string,
  targetLang: string
): Promise<string> => {
  if (!audioPath) {
    throw new Error('Audio file is required');
  }

  try {
    const formData = new FormData();
    const audioFile: Record<string, string | number | boolean> = {
      uri: audioPath,
      type: 'audio/m4a',
      name: 'audio.m4a',
    };
    formData.append('audio', audioFile as unknown as Blob);
    formData.append('sourceLang', sourceLang);
    formData.append('targetLang', targetLang);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/translate/voice`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Add to history
    useTranslationStore.getState().addToHistory({
      sourceLanguage: sourceLang,
      targetLanguage: targetLang,
      sourceText: data.recognizedText || '',
      translatedText: data.translatedText,
      type: 'voice',
      isFavorite: false,
    });

    return data.translatedText;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    console.error('Voice translation error:', error);
    throw new Error('Voice translation failed. Please try again.');
  }
};

/**
 * Translate image text (OCR)
 * @param imagePath - Path to image file
 * @param sourceLang - Source language code
 * @param targetLang - Target language code
 * @returns Object with extracted and translated text
 */
export const translateImage = async (
  imagePath: string,
  sourceLang: string,
  targetLang: string
): Promise<{ extractedText: string; translatedText: string }> => {
  if (!imagePath) {
    throw new Error('Image file is required');
  }

  try {
    const formData = new FormData();
    const imageFile: Record<string, string | number | boolean> = {
      uri: imagePath,
      type: 'image/jpeg',
      name: 'image.jpg',
    };
    formData.append('image', imageFile as unknown as Blob);
    formData.append('sourceLang', sourceLang);
    formData.append('targetLang', targetLang);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/translate/image`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Add to history
    useTranslationStore.getState().addToHistory({
      sourceLanguage: sourceLang,
      targetLanguage: targetLang,
      sourceText: data.extractedText,
      translatedText: data.translatedText,
      type: 'image',
      isFavorite: false,
    });

    return {
      extractedText: data.extractedText,
      translatedText: data.translatedText,
    };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    console.error('Image translation error:', error);
    throw new Error('Image translation failed. Please try again.');
  }
};

/**
 * Get translation history
 * @returns Array of translation history items
 */
export const getTranslationHistory = () => {
  return useTranslationStore.getState().history;
};

/**
 * Get favorite translations only
 * @returns Array of favorite translation items
 */
export const getFavoriteTranslations = () => {
  const { history } = useTranslationStore.getState();
  return history.filter((item) => item.isFavorite);
};

/**
 * Toggle favorite status for a translation
 * @param id - Translation item ID
 */
export const toggleFavorite = (id: string) => {
  useTranslationStore.getState().toggleFavorite(id);
};

/**
 * Delete a translation from history
 * @param id - Translation item ID
 */
export const deleteFromHistory = (id: string) => {
  useTranslationStore.getState().deleteHistory(id);
};

/**
 * Clear all translation history
 */
export const clearTranslationHistory = () => {
  useTranslationStore.getState().clearHistory();
};

/**
 * Swap source and target languages
 */
export const swapLanguages = () => {
  useTranslationStore.getState().swapLanguages();
};

/**
 * Set source language
 * @param lang - Language code
 */
export const setSourceLanguage = (lang: string) => {
  useTranslationStore.getState().setSourceLanguage(lang);
};

/**
 * Set target language
 * @param lang - Language code
 */
export const setTargetLanguage = (lang: string) => {
  useTranslationStore.getState().setTargetLanguage(lang);
};
