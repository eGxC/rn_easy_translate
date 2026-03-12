export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export interface TranslationHistory {
  id: string;
  sourceLanguage: string;
  targetLanguage: string;
  sourceText: string;
  translatedText: string;
  type: 'text' | 'voice' | 'image' | 'camera';
  timestamp: number;
  isFavorite: boolean;
}

export interface OfflineLanguagePack {
  code: string;
  name: string;
  size: number;
  isInstalled: boolean;
  isDownloading: boolean;
  downloadProgress: number;
  hasUpdate: boolean;
  version: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isPremium: boolean;
  premiumExpiry?: number;
}

export interface TranslationRequest {
  sourceLanguage: string;
  targetLanguage: string;
  text: string;
  useOffline?: boolean;
}

export interface TranslationResponse {
  translatedText: string;
  detectedLanguage?: string;
  pronunciation?: string;
}

export * from './navigation';
