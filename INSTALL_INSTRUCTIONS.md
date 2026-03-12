# Hướng dẫn cài đặt EasyTranslate AI

## Yêu cầu hệ thống

- **Node.js**: >= 20.19.4 (QUAN TRỌNG!)
- **npm**: >= 10.2.4
- **Java**: JDK 17 (cho Android)
- **Xcode**: >= 15 (cho iOS, chỉ trên macOS)
- **CocoaPods**: >= 1.15 (cho iOS)

## Lỗi hiện tại

Bạn đang gặp lỗi:
```
error (0 , _util.styleText) is not a function.
```

**Nguyên nhân**: Node.js 20.11.0 không hỗ trợ `util.styleText()` - cần Node.js >= 20.19.4

## Giải pháp: Nâng cấp Node.js

### Sử dụng nvm (Khuyến nghị)

```bash
# Cài đặt nvm nếu chưa có
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell
source ~/.bashrc  # hoặc ~/.zshrc nếu dùng zsh

# Cài đặt Node.js mới nhất
nvm install 22

# Sử dụng Node.js mới
nvm use 22

# Kiểm tra version
node --version  # Nên hiển thị v22.x.x hoặc >= 20.19.4
```

### Sử dụng Homebrew (macOS)

```bash
# Update Homebrew
brew update

# Nâng cấp Node.js
brew upgrade node

# Kiểm tra version
node --version
```

### Download trực tiếp

Tải từ: https://nodejs.org/ (chọn LTS version)

## Sau khi nâng cấp Node.js

```bash
# 1. Xóa node_modules và package-lock.json
rm -rf node_modules package-lock.json

# 2. Cài đặt lại dependencies
npm install --legacy-peer-deps

# 3. Cài đặt pods (iOS - chỉ trên macOS)
cd ios
bundle install
bundle exec pod install
cd ..

# 4. Start Metro bundler
npm start

# 5. Trong terminal khác, chạy app
npm run android  # cho Android
# hoặc
npm run ios      # cho iOS
```

## Lệnh hữu ích

```bash
# Kiểm tra version
node --version
npm --version

# Clean cache
npm cache clean --force
watchman watch-del-all  # nếu có watchman

# Reset Metro
npm start -- --reset-cache

# Clean build
# Android:
cd android && ./gradlew clean && cd ..

# iOS:
cd ios && rm -rf build Pods && bundle exec pod install && cd ..
```

## Lỗi thường gặp

### 1. "styleText is not a function"
- **Giải pháp**: Nâng cấp Node.js >= 20.19.4

### 2. "EBADENGINE Unsupported engine"
- **Giải pháp**: Warnings này có thể bỏ qua nếu Node >= 20.11.0, nhưng nên nâng cấp để tránh lỗi

### 3. CocoaPods không tìm thấy (iOS)
```bash
sudo gem install cocoapods
```

### 4. Gradle build failed (Android)
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 5. Metro bundler port đã được sử dụng
```bash
# Kill process trên port 8081
lsof -ti:8081 | xargs kill -9

# Hoặc dùng script
npm start -- --port 8082
```

## Cấu trúc dự án

```
rn_easy_translate/
├── src/                    # Source code
│   ├── i18n/              # Đa ngôn ngữ
│   ├── store/             # State management
│   ├── types/             # TypeScript types
│   ├── native/            # Native module interfaces
│   └── utils/             # Utilities
├── android/               # Android native code
│   └── app/src/main/java/com/easytranslateai/
│       ├── MLKitTranslatorModule.kt
│       └── MLKitTranslatorPackage.kt
├── ios/                   # iOS native code (chưa tạo)
├── design/                # Design files
└── PROJECT_STATUS.md      # Tài liệu chi tiết
```

## Tiếp theo

Sau khi khởi chạy thành công:
1. Xem [PROJECT_STATUS.md](PROJECT_STATUS.md) để biết chi tiết
2. Bắt đầu phát triển UI components
3. Tích hợp Appwrite cho authentication
4. Implement các tính năng translation

## Hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. Node.js version: `node --version` (phải >= 20.19.4)
2. npm version: `npm --version`
3. Java version: `java --version` (phải JDK 17)
4. Xcode version (macOS): `xcodebuild -version`
