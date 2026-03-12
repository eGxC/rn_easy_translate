# Internationalization (i18n) Status

## Current Status

### ✅ Complete Translations (144 lines)
- **English** (`en.json`) - 100% complete
- **Vietnamese** (`vi.json`) - 100% complete

### ⚠️ Partial Translations (34 lines - 24% complete)
- **Chinese** (`zh.json`) - Basic keys only
- **Japanese** (`ja.json`) - Basic keys only
- **Korean** (`ko.json`) - Basic keys only
- **Thai** (`th.json`) - Basic keys only

## Missing Sections in Partial Translations

The following sections need to be translated for zh, ja, ko, th:

```
translate: {
  textTranslation, sourceLanguage, targetLanguage,
  detectedLanguage, translation, characterCount, autoDetect
}

settings: {
  title, account, free, upgradeToPro, translation,
  offlineLanguages, languagesDownloaded, voiceSettings,
  defaultVoice, autoPlaySound, showSubtitleOverlay,
  general, notifications, theme, systemTheme, support,
  helpFeedback, privacyPolicy, signOut, version
}

offlineLanguages: {
  title, usedSpace, deviceFree, sufficientSpace,
  installed, allLanguages, onDevice, availableForDownload,
  updateAvailable, downloading, download, delete, update
}

history: {
  title, searchHistory, all, text, voice,
  today, yesterday, edit, noHistory
}

premium: {
  title, unlimited, unlimitedDesc, offline, offlineDesc,
  adFree, adFreeDesc, priority, priorityDesc, monthly,
  yearly, save20, startTrial, restore, terms, privacy
}

languages: {
  en, vi, zh, ja, ko, th, fr, es, de, it, ru, ar, hi, pt
}
```

## Fallback Behavior

The app is configured to fallback to English for missing translations:

```typescript
// src/i18n/index.ts
i18n.init({
  fallbackLng: 'en',
  returnNull: false,
  returnEmptyString: false,
});
```

This means:
- Users selecting zh/ja/ko/th will see English text for incomplete sections
- No runtime errors will occur
- App remains fully functional

## Translation Priority

### Phase 1: Core User Flow (High Priority)
Focus on sections users see first:
1. `onboarding` - ✅ Complete in all languages
2. `auth` - ✅ Complete in all languages
3. `home` - ✅ Complete in all languages
4. `common` - ✅ Complete in all languages

### Phase 2: Main Features (Medium Priority)
Complete these for better UX:
1. `translate` - Translation screen labels
2. `settings` - Settings screen
3. `languages` - Language names

### Phase 3: Advanced Features (Low Priority)
Can be added later:
1. `offlineLanguages` - Offline package management
2. `history` - History screen
3. `premium` - Premium features

## How to Complete Translations

### Option 1: Manual Translation
1. Copy structure from `en.json`
2. Translate all values
3. Test with language switcher

### Option 2: Professional Translation Service
1. Export `en.json` to translation service
2. Import translated files
3. Validate formatting (especially interpolation like `{{count}}`)

### Option 3: Use as Template
Current incomplete files serve as templates showing:
- Which keys are most important (already translated)
- Translation style and tone
- How to handle special characters

## Testing Translations

```typescript
// Switch language in app
import i18n from './src/i18n';

// Test each language
i18n.changeLanguage('zh');
i18n.changeLanguage('ja');
i18n.changeLanguage('ko');
i18n.changeLanguage('th');

// Check for missing keys (will show English fallback)
```

## Interpolation Guidelines

Some translations use interpolation:

```json
{
  "characterCount": "{{count}} / 5000",
  "languagesDownloaded": "{{count}} languages downloaded",
  "version": "Version {{version}}"
}
```

**Important**: Maintain `{{variable}}` syntax exactly as shown.

## Language-Specific Considerations

### Chinese (zh.json)
- Consider Simplified vs Traditional variants
- Current file uses Simplified Chinese
- May need separate `zh-CN` and `zh-TW` files

### Japanese (ja.json)
- Formal vs casual tone established in current translations
- Maintains polite form (です/ます)

### Korean (ko.json)
- Uses formal register
- Maintains 하십시오 style

### Thai (th.json)
- Uses polite particles (ครับ/ค่ะ) where appropriate
- Formal business tone

## File Structure

```
src/i18n/
├── index.ts              # i18n configuration
├── README.md            # This file
└── locales/
    ├── en.json          # ✅ English (complete)
    ├── vi.json          # ✅ Vietnamese (complete)
    ├── zh.json          # ⚠️ Chinese (partial)
    ├── ja.json          # ⚠️ Japanese (partial)
    ├── ko.json          # ⚠️ Korean (partial)
    └── th.json          # ⚠️ Thai (partial)
```

## Next Steps

1. **Before production launch**: Complete all 6 languages to 100%
2. **For MVP**: Current setup is acceptable (English fallback works)
3. **Ongoing**: Add new keys to ALL language files simultaneously

## Notes

- i18next automatically handles pluralization
- RTL languages (like Arabic) would need additional configuration
- Consider using namespaces for large apps (currently using single namespace)
- Translation keys follow hierarchical structure (dot notation)

---

**Last Updated**: 2025-12-22
**Status**: 2/6 languages complete, fallback to English configured
