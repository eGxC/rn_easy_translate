import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TranslationHistory } from '../types';

interface TranslationState {
  sourceLanguage: string;
  targetLanguage: string;
  sourceText: string;
  translatedText: string;
  isTranslating: boolean;
  history: TranslationHistory[];
  setSourceLanguage: (lang: string) => void;
  setTargetLanguage: (lang: string) => void;
  setSourceText: (text: string) => void;
  swapLanguages: () => void;
  translate: (text: string, source: string, target: string) => Promise<void>;
  addToHistory: (item: Omit<TranslationHistory, 'id' | 'timestamp'>) => void;
  toggleFavorite: (id: string) => void;
  deleteHistory: (id: string) => void;
  clearHistory: () => void;
}

export const useTranslationStore = create<TranslationState>()(
  persist((set, get) => ({
  sourceLanguage: 'en',
  targetLanguage: 'vi',
  sourceText: '',
  translatedText: '',
  isTranslating: false,
  history: [],

  setSourceLanguage: (lang) => set({ sourceLanguage: lang }),
  setTargetLanguage: (lang) => set({ targetLanguage: lang }),
  setSourceText: (text) => set({ sourceText: text }),

  swapLanguages: () => {
    const { sourceLanguage, targetLanguage, sourceText, translatedText } = get();
    set({
      sourceLanguage: targetLanguage,
      targetLanguage: sourceLanguage,
      sourceText: translatedText,
      translatedText: sourceText,
    });
  },

  translate: async (text, source, target) => {
    set({ isTranslating: true });
    try {
      // TODO: Implement actual translation API
      // For now, just mock translation
      await new Promise<void>((resolve) => setTimeout(resolve, 1000));
      const mockTranslation = `[${target}] Translation of: ${text}`;
      set({ translatedText: mockTranslation });

      // Add to history
      get().addToHistory({
        sourceLanguage: source,
        targetLanguage: target,
        sourceText: text,
        translatedText: mockTranslation,
        type: 'text',
        isFavorite: false,
      });
    } catch (error) {
      console.error('Translation error:', error);
      throw error;
    } finally {
      set({ isTranslating: false });
    }
  },

  addToHistory: (item) => {
    const newItem: TranslationHistory = {
      ...item,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    set((state) => ({
      history: [newItem, ...state.history],
    }));
  },

  toggleFavorite: (id) => {
    set((state) => ({
      history: state.history.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      ),
    }));
  },

  deleteHistory: (id) => {
    set((state) => ({
      history: state.history.filter((item) => item.id !== id),
    }));
  },

  clearHistory: () => set({ history: [] }),
  }),
  {
    name: 'translation-storage',
    storage: createJSONStorage(() => AsyncStorage),
  }
));
