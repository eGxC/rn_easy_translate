# EasyTranslate AI - Integration Guide

## Backend API Integration

Hướng dẫn tích hợp các chức năng backend và native modules với UI đã được xây dựng.

## 1. Translation API Integration

### Text Translation
**File**: `src/screens/TextTranslationScreen.tsx`
**Location**: `handleTranslate()` function (Line 51)

```typescript
// Current: Mock implementation
const result = `[${targetLang}] Translated: ${inputText}`;
setOutputText(result);

// Replace with actual API call:
const response = await fetch('YOUR_API_ENDPOINT/translate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: inputText,
    sourceLang: sourceLang,
    targetLang: targetLang,
  }),
});

const data = await response.json();
setOutputText(data.translatedText);
```

### Voice Translation
**File**: `src/screens/VoiceTranslationScreen.tsx`
**Location**: `handleTranslate()` function (Line 49)

```typescript
// Similar structure - replace with translation API
const response = await fetch('YOUR_API_ENDPOINT/translate/voice', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: recognizedText,
    sourceLang: sourceLang,
    targetLang: targetLang,
  }),
});
```

### Image/Camera Translation
**File**: `src/screens/CameraTranslationScreen.tsx`
**Location**: `handleTranslate()` function (Line 50)

```typescript
// For OCR + Translation
const response = await fetch('YOUR_API_ENDPOINT/translate/image', {
  method: 'POST',
  headers: { 'Content-Type': 'multipart/form-data' },
  body: formData, // Contains image + language settings
});
```

## 2. Authentication API Integration

### Sign In
**File**: `src/store/useAuthStore.ts`
**Location**: `signIn()` function (Line 22)

```typescript
// Current: Mock user
const mockUser: User = {
  id: '1',
  email,
  name: email.split('@')[0],
  isPremium: false,
};

// Replace with actual authentication:
const response = await fetch('YOUR_API_ENDPOINT/auth/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});

const data = await response.json();
const user: User = data.user;
set({ user, isAuthenticated: true });
```

### Sign Up
**File**: `src/store/useAuthStore.ts`
**Location**: `signUp()` function (Line 43)

```typescript
// Replace with actual registration:
const response = await fetch('YOUR_API_ENDPOINT/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, name }),
});

const data = await response.json();
const user: User = data.user;
set({ user, isAuthenticated: true });
```

### Check Auth Session
**File**: `src/store/useAuthStore.ts`
**Location**: `checkAuth()` function (Line 76)

```typescript
// Check if user session is valid:
const response = await fetch('YOUR_API_ENDPOINT/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  },
});

if (response.ok) {
  const data = await response.json();
  set({ user: data.user, isAuthenticated: true });
} else {
  set({ user: null, isAuthenticated: false });
}
```

## 3. Native Module Integration

### Voice Recognition
**File**: `src/screens/VoiceTranslationScreen.tsx`
**Package**: `@react-native-voice/voice`

```typescript
import Voice from '@react-native-voice/voice';

const handleStartListening = async () => {
  setIsListening(true);
  try {
    await Voice.start('en-US'); // Set source language

    Voice.onSpeechResults = (event: SpeechResultsEvent) => {
      setRecognizedText(event.value[0]);
      setIsListening(false);
    };

    Voice.onSpeechError = (error) => {
      console.error('Voice error:', error);
      setIsListening(false);
    };
  } catch (error) {
    setIsListening(false);
  }
};
```

**Clean up:**
```typescript
useEffect(() => {
  return () => {
    Voice.destroy().then(Voice.removeAllListeners);
  };
}, []);
```

### Text-to-Speech
**File**: `src/screens/VoiceTranslationScreen.tsx`
**Package**: `react-native-tts`

```typescript
import Tts from 'react-native-tts';

const handleSpeak = async () => {
  try {
    Tts.setDefaultLanguage(targetLang);
    await Tts.speak(translatedText);
  } catch (error) {
    console.error('TTS error:', error);
  }
};
```

### Camera & Image Processing
**File**: `src/screens/CameraTranslationScreen.tsx`
**Packages**: `react-native-vision-camera`, `react-native-image-picker`

```typescript
import { useCameraDevice, Camera } from 'react-native-vision-camera';
import { launchImageLibrary } from 'react-native-image-picker';

const handleTakePhoto = async () => {
  // Capture photo with camera
  const photo = await cameraRef.current?.takePhoto();
  setCapturedImage(photo.path);

  // Send to OCR API
  const response = await fetch('YOUR_API_ENDPOINT/ocr', {
    method: 'POST',
    body: formData, // Contains image
  });

  const data = await response.json();
  setExtractedText(data.text);
};

const handleChooseFromGallery = () => {
  launchImageLibrary({ mediaType: 'photo' }, (response) => {
    if (!response.didCancel && response.assets) {
      const uri = response.assets[0].uri;
      setCapturedImage(uri);
      // Send to OCR API
    }
  });
};
```

### ML Kit Text Recognition
**File**: Android/iOS native modules already created
**Modules**: `MLKitTranslatorModule.kt` (Android), Swift equivalent (iOS)

```typescript
// Usage in React Native:
import { NativeModules } from 'react-native';
const { MLKitTranslatorModule } = NativeModules;

const recognizeText = async (imagePath: string) => {
  try {
    const result = await MLKitTranslatorModule.recognizeText(imagePath);
    setExtractedText(result);
  } catch (error) {
    console.error('OCR error:', error);
  }
};
```

## 4. History & Saved Translations

### Save Translation
**File**: Create `src/services/translationService.ts`

```typescript
import { useTranslationStore } from '../store/useTranslationStore';

export const saveTranslation = async (
  sourceText: string,
  translatedText: string,
  sourceLanguage: string,
  targetLanguage: string,
  type: 'text' | 'voice' | 'image' | 'camera'
) => {
  const response = await fetch('YOUR_API_ENDPOINT/translations', {
    method: 'POST',
    body: JSON.stringify({
      sourceText,
      translatedText,
      sourceLanguage,
      targetLanguage,
      type,
      timestamp: Date.now(),
    }),
  });

  const data = await response.json();
  useTranslationStore.setState((state) => ({
    history: [data, ...state.history],
  }));
};
```

### Fetch History
**File**: `src/screens/HistoryScreen.tsx`

```typescript
useEffect(() => {
  const fetchHistory = async () => {
    const response = await fetch('YOUR_API_ENDPOINT/translations/history');
    const data = await response.json();
    setHistory(data.translations);
  };

  fetchHistory();
}, []);
```

## 5. Database Schema (Appwrite/Firebase)

### Collections

#### Users
```javascript
{
  id: string (unique)
  email: string
  name: string
  passwordHash: string
  isPremium: boolean
  premiumExpiry?: number (unix timestamp)
  createdAt: number
  updatedAt: number
}
```

#### Translations
```javascript
{
  id: string (unique)
  userId: string (foreign key)
  sourceLanguage: string
  targetLanguage: string
  sourceText: string
  translatedText: string
  type: 'text' | 'voice' | 'image' | 'camera'
  isSaved: boolean
  timestamp: number
  createdAt: number
}
```

#### OfflineLanguages
```javascript
{
  id: string (unique)
  userId: string (foreign key)
  languageCode: string
  size: number (in bytes)
  isInstalled: boolean
  version: string
  downloadedAt: number
}
```

## 6. State Management

### Translation Store
**File**: `src/store/useTranslationStore.ts`

Add methods:
```typescript
interface TranslationState {
  // ... existing
  addToHistory: (translation: TranslationHistory) => void;
  saveFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  clearHistory: () => void;
  loadHistory: () => Promise<void>;
}
```

### Auth Store
**File**: `src/store/useAuthStore.ts`

Already has:
- `signIn()`
- `signUp()`
- `signOut()`
- `checkAuth()`
- `setUser()`

## 7. Error Handling

Add to all API calls:
```typescript
try {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();
  return data;
} catch (error) {
  if (error instanceof TypeError) {
    console.error('Network error:', error);
    // Show offline mode UI
  } else {
    console.error('API error:', error);
    // Show error toast
  }
  throw error;
}
```

## 8. Environment Configuration

Create `.env` file:
```
REACT_APP_API_URL=https://api.example.com
REACT_APP_API_KEY=your_api_key
REACT_APP_APPWRITE_URL=https://appwrite.example.com
REACT_APP_APPWRITE_PROJECT_ID=project_id
```

Load in code:
```typescript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const API_KEY = process.env.REACT_APP_API_KEY || '';
```

## 9. Testing API Integration

Create `src/services/__tests__/translationService.test.ts`:
```typescript
import { saveTranslation } from '../translationService';

describe('Translation Service', () => {
  it('should save translation', async () => {
    const result = await saveTranslation(
      'Hello',
      'Xin chào',
      'en',
      'vi',
      'text'
    );

    expect(result).toHaveProperty('id');
    expect(result.sourceText).toBe('Hello');
  });
});
```

## 10. Checklist

- [ ] Setup API endpoints
- [ ] Implement authentication endpoints
- [ ] Implement translation API
- [ ] Setup database collections
- [ ] Implement voice recognition
- [ ] Implement text-to-speech
- [ ] Implement camera integration
- [ ] Implement OCR with MLKit
- [ ] Setup offline language packs
- [ ] Implement error handling & logging
- [ ] Add loading states
- [ ] Add toast notifications
- [ ] Test all flows
- [ ] Performance optimization
- [ ] Deploy to production

## Support & Resources

- React Native Docs: https://reactnative.dev
- React Navigation: https://reactnavigation.org
- Appwrite: https://appwrite.io
- Firebase: https://firebase.google.com

---

**Last Updated**: 2024-12-23
