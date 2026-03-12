import { Language } from '../types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
];

export const TRANSLATION_MODES = [
  {
    id: 'voice',
    name: 'Voice',
    icon: 'microphone',
    gradient: ['#1E90FF', '#0066CC'],
  },
  {
    id: 'camera',
    name: 'Camera',
    icon: 'camera',
    gradient: ['#9C27B0', '#6A1B9A'],
  },
  {
    id: 'conversation',
    name: 'Conversation',
    icon: 'chat',
    gradient: ['#4CAF50', '#2E7D32'],
  },
  {
    id: 'subtitle',
    name: 'Subtitle',
    icon: 'subtitles',
    gradient: ['#FF5722', '#D84315'],
  },
];

export const APP_CONFIG = {
  maxTextLength: 5000,
  maxHistoryItems: 100,
  cacheDuration: 7 * 24 * 60 * 60 * 1000, // 7 days
};
