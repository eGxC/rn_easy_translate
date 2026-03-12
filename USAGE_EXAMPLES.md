# Usage Examples - EasyTranslate AI

Hướng dẫn cách sử dụng các hooks và services trong ứng dụng.

## Table of Contents
1. [Authentication Hook](#authentication-hook)
2. [Translation Hook](#translation-hook)
3. [Translation Service](#translation-service)
4. [Auth Service](#auth-service)
5. [Store Access](#store-access)

## Authentication Hook

### Basic Usage

```typescript
import { useAuth } from '../hooks';

export const MyAuthComponent: React.FC = () => {
  const { signIn, signUp, signOut, user, isAuthenticated, isLoading } = useAuth();

  const handleSignIn = async () => {
    try {
      const user = await signIn('user@example.com', 'password123');
      console.log('Signed in:', user);
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  const handleSignUp = async () => {
    try {
      const user = await signUp('newuser@example.com', 'password123', 'John Doe');
      console.log('Signed up:', user);
    } catch (error) {
      console.error('Sign up failed:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      console.log('Signed out');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <View>
      {isAuthenticated ? (
        <>
          <Text>Welcome, {user?.name}!</Text>
          <Button title="Sign Out" onPress={handleSignOut} />
        </>
      ) : (
        <>
          <Button title="Sign In" onPress={handleSignIn} />
          <Button title="Sign Up" onPress={handleSignUp} />
        </>
      )}
    </View>
  );
};
```

### Update Profile

```typescript
const { updateProfile } = useAuth();

const handleUpdateProfile = async () => {
  try {
    const updatedUser = await updateProfile({
      name: 'Jane Doe',
      isPremium: true,
    });
    console.log('Profile updated:', updatedUser);
  } catch (error) {
    console.error('Update failed:', error);
  }
};
```

### Request Password Reset

```typescript
const { requestPasswordReset } = useAuth();

const handlePasswordReset = async (email: string) => {
  try {
    await requestPasswordReset(email);
    console.log('Password reset email sent');
  } catch (error) {
    console.error('Reset request failed:', error);
  }
};
```

## Translation Hook

### Text Translation

```typescript
import { useTranslation } from '../hooks';

export const TextTranslationComponent: React.FC = () => {
  const {
    sourceLanguage,
    targetLanguage,
    sourceText,
    translatedText,
    isTranslating,
    translate,
    swapLanguages,
    setSourceLanguage,
    setTargetLanguage,
  } = useTranslation();

  const handleTranslate = async () => {
    try {
      const result = await translate(sourceText, sourceLanguage, targetLanguage);
      console.log('Translation:', result);
    } catch (error) {
      console.error('Translation failed:', error);
    }
  };

  return (
    <View>
      <Picker
        selectedValue={sourceLanguage}
        onValueChange={setSourceLanguage}
      >
        <Picker.Item label="English" value="en" />
        <Picker.Item label="Vietnamese" value="vi" />
      </Picker>

      <Button title="Swap" onPress={swapLanguages} />

      <Picker
        selectedValue={targetLanguage}
        onValueChange={setTargetLanguage}
      >
        <Picker.Item label="English" value="en" />
        <Picker.Item label="Vietnamese" value="vi" />
      </Picker>

      <TextInput
        value={sourceText}
        placeholder="Enter text"
        editable={!isTranslating}
      />

      <Button
        title={isTranslating ? 'Translating...' : 'Translate'}
        onPress={handleTranslate}
        disabled={isTranslating}
      />

      {translatedText && <Text>{translatedText}</Text>}
    </View>
  );
};
```

### Voice Translation

```typescript
const { translateVoice, translatedText } = useTranslation();

const handleVoiceTranslate = async (audioPath: string) => {
  try {
    const result = await translateVoice(audioPath, 'en', 'vi');
    console.log('Voice translation:', result);
  } catch (error) {
    console.error('Voice translation failed:', error);
  }
};
```

### Image Translation

```typescript
const { translateImage } = useTranslation();

const handleImageTranslate = async (imagePath: string) => {
  try {
    const { extractedText, translatedText } = await translateImage(
      imagePath,
      'en',
      'vi'
    );
    console.log('Extracted:', extractedText);
    console.log('Translated:', translatedText);
  } catch (error) {
    console.error('Image translation failed:', error);
  }
};
```

### History Management

```typescript
const {
  history,
  toggleFavorite,
  deleteFromHistory,
  clearHistory,
} = useTranslation();

const handleToggleFavorite = (id: string) => {
  toggleFavorite(id);
};

const handleDeleteHistory = (id: string) => {
  deleteFromHistory(id);
};

const handleClearAll = () => {
  clearHistory();
};

return (
  <FlatList
    data={history}
    renderItem={({ item }) => (
      <View>
        <Text>{item.sourceText}</Text>
        <Text>{item.translatedText}</Text>
        <Button
          title={item.isFavorite ? '★ Favorite' : '☆ Favorite'}
          onPress={() => toggleFavorite(item.id)}
        />
        <Button
          title="Delete"
          onPress={() => deleteFromHistory(item.id)}
        />
      </View>
    )}
    keyExtractor={(item) => item.id}
  />
);
```

## Translation Service

Direct service usage (preferred: use hook instead)

```typescript
import * as translationService from '../services/translationService';

// Text translation
const result = await translationService.translateText('Hello', 'en', 'vi');

// Voice translation
const voiceResult = await translationService.translateVoice(
  '/path/to/audio.m4a',
  'en',
  'vi'
);

// Image translation
const imageResult = await translationService.translateImage(
  '/path/to/image.jpg',
  'en',
  'vi'
);

// Get history
const history = translationService.getTranslationHistory();

// Get favorites
const favorites = translationService.getFavoriteTranslations();

// Clear history
translationService.clearTranslationHistory();
```

## Auth Service

Direct service usage (preferred: use hook instead)

```typescript
import * as authService from '../services/authService';

// Sign in
const user = await authService.signIn('user@example.com', 'password123');

// Sign up
const newUser = await authService.signUp(
  'newuser@example.com',
  'password123',
  'John Doe'
);

// Sign out
await authService.signOut();

// Check auth status
const authUser = await authService.checkAuth();

// Get current user
const currentUser = authService.getCurrentUser();

// Check if authenticated
const isAuth = authService.isAuthenticated();

// Update profile
const updated = await authService.updateProfile({
  name: 'Jane Doe',
  isPremium: true,
});

// Request password reset
await authService.requestPasswordReset('user@example.com');
```

## Store Access

Direct store access (for advanced use)

```typescript
import { useAuthStore } from '../store/useAuthStore';
import { useTranslationStore } from '../store/useTranslationStore';

// Auth Store
const authStore = useAuthStore();
console.log(authStore.user);
console.log(authStore.isAuthenticated);
authStore.setUser(newUser);

// Translation Store
const translationStore = useTranslationStore();
console.log(translationStore.sourceLanguage);
console.log(translationStore.history);
translationStore.setSourceLanguage('en');
translationStore.swapLanguages();
await translationStore.translate('Hello', 'en', 'vi');
translationStore.addToHistory({
  sourceLanguage: 'en',
  targetLanguage: 'vi',
  sourceText: 'Hello',
  translatedText: 'Xin chào',
  type: 'text',
  isFavorite: false,
});
```

## Error Handling

```typescript
import { useState } from 'react';
import { useTranslation } from '../hooks';

export const ErrorHandlingExample: React.FC = () => {
  const { translate } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async (text: string) => {
    setError(null);
    try {
      const result = await translate(text, 'en', 'vi');
      console.log('Success:', result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(message);
    }
  };

  return (
    <View>
      <Button title="Translate" onPress={() => handleTranslate('Hello')} />
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
    </View>
  );
};
```

## Loading States

```typescript
import { useTranslation } from '../hooks';

export const LoadingExample: React.FC = () => {
  const { translate, isTranslating } = useTranslation();

  return (
    <Button
      title={isTranslating ? 'Translating...' : 'Translate'}
      onPress={async () => {
        await translate('Hello', 'en', 'vi');
      }}
      disabled={isTranslating}
    />
  );
};
```

## Combining Multiple Hooks

```typescript
import { useAuth, useTranslation } from '../hooks';

export const AppComponent: React.FC = () => {
  const { user, signOut } = useAuth();
  const { history, toggleFavorite } = useTranslation();

  if (!user) {
    return <SignInScreen />;
  }

  return (
    <View>
      <Header user={user} onSignOut={signOut} />
      <TranslationList
        items={history}
        onFavoriteToggle={toggleFavorite}
      />
    </View>
  );
};
```

## Best Practices

1. **Use Hooks in Components**: Always use `useAuth()` and `useTranslation()` hooks
2. **Handle Errors**: Wrap service calls in try-catch blocks
3. **Show Loading States**: Use `isLoading` and `isTranslating` flags
4. **Validate Input**: Check email/password before calling auth services
5. **Use TypeScript**: Leverage type safety for better development
6. **Memoize Callbacks**: Use `useCallback` for performance optimization
7. **Check Auth State**: Always verify `isAuthenticated` before accessing user data

---

For more information, see [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) and [IMPLEMENTATION_COMPLETE.md](./IMPLEMENTATION_COMPLETE.md)
