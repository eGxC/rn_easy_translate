# 🌍 EasyTranslate AI

Ứng dụng dịch thuật đa ngôn ngữ với AI và ML Kit, hỗ trợ dịch offline.

![React Native](https://img.shields.io/badge/React_Native-0.83.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Tính năng

- 🌐 **Đa ngôn ngữ**: Hỗ trợ 70+ ngôn ngữ
- 📱 **4 Chế độ dịch**: Text, Voice, Camera, Conversation
- 🔌 **Offline Translation**: ML Kit cho dịch ngoại tuyến
- 🎙️ **Voice Recognition**: Nhận diện giọng nói
- 📸 **Camera OCR**: Dịch từ hình ảnh
- 💬 **Conversation Mode**: Dịch hội thoại 2 chiều
- 📝 **Subtitle Mode**: Phụ đề real-time
- 🔐 **Authentication**: Email, Google, Facebook, Apple
- 💾 **History**: Lưu trữ lịch sử dịch
- ⭐ **Phrasebook**: Sổ tay cụm từ yêu thích

## 🚀 Quick Start

### ⚠️ Lưu ý quan trọng

**Node.js version hiện tại (20.11.0) CHƯA ĐỦ để chạy React Native 0.83.1!**

Bạn cần Node.js >= 20.19.4 hoặc Node 22.x

### 1. Kiểm tra Node version

```bash
./check-node.sh
```

### 2. Nâng cấp Node.js (nếu cần)

#### Sử dụng NVM (Khuyến nghị)
```bash
# Cài đặt NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc  # hoặc ~/.zshrc

# Cài Node 22
nvm install 22
nvm use 22
```

#### Sử dụng Homebrew (macOS)
```bash
brew update
brew upgrade node
```

### 3. Setup dự án

```bash
# Setup tự động (sau khi nâng cấp Node)
./setup.sh
```

Hoặc setup thủ công:

```bash
# Xóa cài đặt cũ
rm -rf node_modules package-lock.json

# Cài dependencies
npm install --legacy-peer-deps

# Setup iOS (chỉ macOS)
cd ios
bundle install
bundle exec pod install
cd ..
```

### 4. Chạy ứng dụng

#### Cách 1: Sử dụng quick start script
```bash
./quick-start.sh
```

#### Cách 2: Chạy thủ công

**Terminal 1 - Metro Bundler:**
```bash
npm start
```

**Terminal 2 - Run App:**
```bash
# Android
npm run android

# iOS (chỉ macOS)
npm run ios
```

## 📁 Cấu trúc dự án

```
rn_easy_translate/
├── src/
│   ├── i18n/                  # Đa ngôn ngữ (6 ngôn ngữ)
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── en.json        # English
│   │       ├── vi.json        # Tiếng Việt
│   │       ├── zh.json        # 中文
│   │       ├── ja.json        # 日本語
│   │       ├── ko.json        # 한국어
│   │       └── th.json        # ไทย
│   ├── store/                 # State management (Zustand)
│   │   ├── useAuthStore.ts
│   │   └── useTranslationStore.ts
│   ├── types/                 # TypeScript definitions
│   ├── native/                # Native module interfaces
│   │   └── MLKitTranslator.ts
│   ├── utils/                 # Utilities & constants
│   ├── screens/               # App screens (TODO)
│   ├── components/            # Reusable components (TODO)
│   └── navigation/            # Navigation setup (TODO)
├── android/
│   └── app/src/main/java/com/easytranslateai/
│       ├── MLKitTranslatorModule.kt      # ✅ Android ML Kit
│       └── MLKitTranslatorPackage.kt
├── ios/                       # iOS native code (TODO)
├── design/                    # Design files (Figma export)
├── PROJECT_STATUS.md          # Trạng thái chi tiết
└── INSTALL_INSTRUCTIONS.md    # Hướng dẫn cài đặt

```

## 🛠️ Tech Stack

### Core
- **React Native** 0.83.1 (bare workflow)
- **TypeScript** 5.8.3
- **NativeWind** 4.x (Tailwind for RN)

### State & Data
- **Zustand** - State management
- **React Query** - Server state
- **MMKV** - Fast storage
- **i18next** - Internationalization

### Features
- **React Navigation** - Navigation
- **ML Kit Translate** - Offline translation (Android ✅, iOS TODO)
- **React Native Voice** - Voice recognition
- **React Native TTS** - Text-to-speech
- **Vision Camera** - Camera features
- **Appwrite** - Backend & Auth

### Development
- **Jest** - Testing
- **ESLint** - Linting
- **Prettier** - Code formatting

## 🎨 Design

Design files trong thư mục `/design` bao gồm:
- ✅ Onboarding screens
- ✅ Authentication (Login/Register)
- ✅ Home với 4 translation modes
- ✅ Text translation screens
- ✅ Voice & Camera translation
- ✅ Settings & Offline language manager
- ✅ History & Premium screens

**Theme**: Dark mode với gradients
**Primary Color**: #1E90FF (Blue)
**Style**: Modern, rounded corners

## 📝 Scripts hữu ích

```bash
# Development
npm start                    # Start Metro
npm run android             # Run Android
npm run ios                 # Run iOS

# Testing & Quality
npm test                    # Run tests
npx tsc --noEmit           # TypeScript check
npm run lint               # Lint code

# Setup
./check-node.sh            # Check Node version
./setup.sh                 # Full setup
./quick-start.sh           # Quick start

# Clean
rm -rf node_modules        # Remove node_modules
npm cache clean --force    # Clean npm cache
watchman watch-del-all     # Reset watchman
```

## 🐛 Troubleshooting

### Lỗi "styleText is not a function"
```bash
# Node version quá thấp
node --version              # Check version
./check-node.sh            # Xem hướng dẫn nâng cấp
```

### Metro bundler không start
```bash
# Kill port 8081
lsof -ti:8081 | xargs kill -9
npm start -- --reset-cache
```

### Android build failed
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS build failed (macOS)
```bash
cd ios
rm -rf Pods build
bundle exec pod install
cd ..
npm run ios
```

## 📚 Tài liệu

- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Trạng thái dự án chi tiết
- [INSTALL_INSTRUCTIONS.md](INSTALL_INSTRUCTIONS.md) - Hướng dẫn cài đặt
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [ML Kit Translation](https://developers.google.com/ml-kit/language/translation)

## 🔜 Roadmap

### Phase 1: Foundation ✅
- [x] Setup React Native project
- [x] Configure i18n (6 languages)
- [x] Create Android ML Kit module
- [x] Setup state management
- [x] Configure Jest & TypeScript

### Phase 2: Core Features (In Progress)
- [ ] Create iOS ML Kit module
- [ ] Setup navigation
- [ ] Build UI components
- [ ] Implement authentication
- [ ] Text translation
- [ ] Voice translation
- [ ] Camera translation

### Phase 3: Advanced Features
- [ ] Conversation mode
- [ ] Subtitle mode
- [ ] Offline language management UI
- [ ] History & Phrasebook
- [ ] Premium features
- [ ] Push notifications

### Phase 4: Polish & Release
- [ ] Performance optimization
- [ ] UI/UX refinement
- [ ] Testing & bug fixes
- [ ] App Store submission
- [ ] Google Play submission

## 👥 Contributing

Dự án đang trong giai đoạn phát triển. Contributions are welcome!

## 📄 License

MIT License - see LICENSE file for details

---

**Powered by React Native & ML Kit** 🚀

*Last updated: 2025-12-22*
