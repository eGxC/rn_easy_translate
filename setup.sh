#!/bin/bash

set -e

echo "🚀 EasyTranslate AI - Setup Script"
echo "===================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node version
echo "📋 Bước 1: Kiểm tra Node.js version..."
./check-node.sh || {
    echo ""
    echo -e "${RED}❌ Node.js version không đủ yêu cầu${NC}"
    echo -e "${YELLOW}⚠️  Vui lòng nâng cấp Node.js trước khi tiếp tục${NC}"
    exit 1
}

echo ""
echo "📋 Bước 2: Dọn dẹp cài đặt cũ..."
if [ -d "node_modules" ]; then
    echo "   Xóa node_modules..."
    rm -rf node_modules
fi
if [ -f "package-lock.json" ]; then
    echo "   Xóa package-lock.json..."
    rm -f package-lock.json
fi

echo ""
echo "📋 Bước 3: Cài đặt npm dependencies..."
npm install --legacy-peer-deps

echo ""
echo "📋 Bước 4: Kiểm tra setup iOS (chỉ trên macOS)..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "   Phát hiện macOS, chuẩn bị iOS setup..."

    if [ -d "ios" ]; then
        cd ios

        # Check if bundle is installed
        if ! command -v bundle &> /dev/null; then
            echo "   Cài đặt bundler..."
            sudo gem install bundler
        fi

        echo "   Cài đặt Ruby gems..."
        bundle install

        echo "   Cài đặt CocoaPods dependencies..."
        bundle exec pod install

        cd ..
        echo -e "${GREEN}   ✅ iOS setup hoàn tất${NC}"
    fi
else
    echo "   Bỏ qua (không phải macOS)"
fi

echo ""
echo "📋 Bước 5: Chạy tests..."
npm test

echo ""
echo "📋 Bước 6: Kiểm tra TypeScript..."
npx tsc --noEmit

echo ""
echo -e "${GREEN}✅ Setup hoàn tất!${NC}"
echo ""
echo "📱 Để chạy app:"
echo "   npm start              # Start Metro bundler"
echo ""
echo "   Trong terminal khác:"
echo "   npm run android        # Chạy trên Android"
echo "   npm run ios            # Chạy trên iOS (macOS only)"
echo ""
echo "🔧 Lệnh hữu ích:"
echo "   npm test               # Chạy tests"
echo "   npx tsc --noEmit       # Kiểm tra TypeScript"
echo "   npm run lint           # Lint code"
echo ""
echo "📚 Tài liệu:"
echo "   PROJECT_STATUS.md      # Trạng thái dự án"
echo "   INSTALL_INSTRUCTIONS.md # Hướng dẫn cài đặt chi tiết"
