# 🎯 Các bước tiếp theo

## ⚠️ LƯU Ý QUAN TRỌNG

**Lỗi hiện tại**: Node.js 20.11.0 không tương thích với React Native 0.83.1

**Giải pháp**: Nâng cấp Node.js lên >= 20.19.4 hoặc Node 22.x

```bash
# Kiểm tra version hiện tại
./check-node.sh

# Nâng cấp với NVM (khuyến nghị)
nvm install 22
nvm use 22

# Hoặc với Homebrew (macOS)
brew update && brew upgrade node
```

---

## 📋 Checklist Setup

### Bước 1: Nâng cấp Node.js ✅
```bash
# Kiểm tra
node --version  # Cần >= 20.19.4

# Nâng cấp (chọn 1 cách)
nvm install 22 && nvm use 22
# hoặc
brew upgrade node
```

### Bước 2: Clean & Reinstall
```bash
# Xóa cài đặt cũ
rm -rf node_modules package-lock.json

# Cài lại
npm install --legacy-peer-deps
```

### Bước 3: Setup iOS (chỉ macOS)
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### Bước 4: Verify Setup
```bash
# Check TypeScript
npx tsc --noEmit

# Run tests
npm test

# Cả 2 phải PASS ✅
```

### Bước 5: Run App
```bash
# Terminal 1
npm start

# Terminal 2
npm run android  # hoặc npm run ios
```

---

## 🚀 Sau khi chạy thành công

### 1. Tạo iOS Native Module (Ưu tiên cao)

File cần tạo:
```
ios/
├── MLKitTranslator.swift
├── MLKitTranslator-Bridging-Header.h
└── Podfile (update với ML Kit dependency)
```

Tham khảo Android implementation tại:
- `android/app/src/main/java/com/easytranslateai/MLKitTranslatorModule.kt`

### 2. Setup Navigation

```bash
# Tạo structure
mkdir -p src/navigation
touch src/navigation/RootNavigator.tsx
touch src/navigation/AuthStack.tsx
touch src/navigation/MainTabs.tsx
touch src/navigation/HomeStack.tsx
```

Screens cần tạo:
- Onboarding (3 screens)
- Auth (Login, Register)
- Main (Home, Saved, History, Settings)
- Translation modes (Text, Voice, Camera, Conversation, Subtitle)

### 3. Build UI Components

Tham khảo design files trong `/design`:

Priority 1 - Core:
- [ ] Button component
- [ ] Input component
- [ ] LanguageSelector
- [ ] TranslationCard
- [ ] GradientCard (cho 4 modes)

Priority 2 - Features:
- [ ] VoiceRecorder
- [ ] CameraTranslator
- [ ] HistoryItem
- [ ] LanguagePackItem

### 4. Implement Features

#### 4.1 Text Translation
```typescript
// src/services/TranslationService.ts
- translateText()
- detectLanguage()
- saveToHistory()
```

#### 4.2 Voice Translation
```typescript
// src/services/VoiceService.ts
- startRecording()
- stopRecording()
- convertSpeechToText()
- speakText()
```

#### 4.3 Camera Translation
```typescript
// src/services/CameraService.ts
- captureImage()
- extractText()
- translateImage()
```

### 5. Integrate Appwrite

```bash
# Trong src/services/AppwriteService.ts
- Configure Appwrite client
- Setup authentication
- Database operations
- File storage (cho ảnh)
```

### 6. NativeWind Configuration

**Lưu ý**: NativeWind babel plugin đã bị remove tạm thời để fix Jest.

Cần add lại sau khi có proper config:
```javascript
// babel.config.js
plugins: [
  'nativewind/babel',  // <- Add lại
  'react-native-reanimated/plugin',
]
```

Và config Metro:
```javascript
// metro.config.js
// Add NativeWind transformer
```

---

## 📚 Tài liệu hữu ích

### Đã có sẵn
- [README.md](README.md) - Overview & Quick start
- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Detailed status
- [INSTALL_INSTRUCTIONS.md](INSTALL_INSTRUCTIONS.md) - Installation guide

### Scripts
- `./check-node.sh` - Kiểm tra Node version
- `./setup.sh` - Setup tự động
- `./quick-start.sh` - Quick start app

### External Docs
- [React Native 0.83](https://reactnative.dev/docs/0.83/getting-started)
- [ML Kit Translation](https://developers.google.com/ml-kit/language/translation)
- [NativeWind](https://www.nativewind.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Appwrite](https://appwrite.io/docs)

---

## 🎯 Development Workflow

### Daily Development
```bash
# Start
npm start

# Run
npm run android  # hoặc ios

# Test changes
npm test
npx tsc --noEmit
```

### Before Commit
```bash
# Lint
npm run lint

# Test
npm test

# Type check
npx tsc --noEmit

# Tất cả phải pass ✅
```

### Debugging
```bash
# Reset Metro
npm start -- --reset-cache

# Clean Android
cd android && ./gradlew clean && cd ..

# Clean iOS
cd ios && rm -rf Pods build && bundle exec pod install && cd ..
```

---

## 💡 Tips

1. **Phát triển từng feature nhỏ**: Không làm quá nhiều cùng lúc
2. **Test thường xuyên**: Chạy test sau mỗi thay đổi lớn
3. **Commit thường xuyên**: Small commits, clear messages
4. **Reference design**: Luôn check design files trong `/design`
5. **Pixel perfect**: Dùng design spec cho sizes chính xác

---

## ❓ Gặp vấn đề?

### Lỗi Node version
```bash
./check-node.sh  # Xem hướng dẫn
```

### Lỗi dependencies
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Lỗi build Android/iOS
```bash
# Xem section Troubleshooting trong README.md
```

### Lỗi khác
1. Check [PROJECT_STATUS.md](PROJECT_STATUS.md)
2. Check [INSTALL_INSTRUCTIONS.md](INSTALL_INSTRUCTIONS.md)
3. Google error message
4. Check React Native docs

---

## 📊 Current Status

✅ **Completed**:
- Project initialization
- Dependencies installation
- i18n setup (6 languages)
- Android ML Kit module
- State management (Zustand)
- Testing setup
- TypeScript configuration

⚠️ **Blocked**:
- App không chạy được do Node version thấp
- Cần nâng cấp Node >= 20.19.4 hoặc 22.x

🚧 **Next**:
- iOS ML Kit module
- Navigation setup
- UI components
- Feature implementation

---

**Last updated**: 2025-12-22
**Status**: Ready for development after Node upgrade
