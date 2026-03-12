#!/bin/bash

# Quick start script - chỉ dùng sau khi đã setup xong

echo "🚀 EasyTranslate AI - Quick Start"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ node_modules không tồn tại!"
    echo "📋 Chạy setup trước:"
    echo "   ./setup.sh"
    exit 1
fi

# Check Node version
CURRENT_NODE_VERSION=$(node --version | sed 's/v//' | cut -d'.' -f1)
if [ "$CURRENT_NODE_VERSION" -lt 20 ]; then
    echo "❌ Node.js version quá thấp!"
    echo "📋 Chạy để kiểm tra:"
    echo "   ./check-node.sh"
    exit 1
fi

echo "✅ Môi trường OK"
echo ""

# Ask what to run
echo "Chọn platform:"
echo "  1) Android"
echo "  2) iOS"
echo "  3) Chỉ start Metro"
echo ""
read -p "Nhập lựa chọn (1-3): " choice

case $choice in
    1)
        echo "🤖 Starting Android..."
        npm start &
        METRO_PID=$!
        echo "⏳ Đợi Metro khởi động..."
        sleep 5
        npm run android
        ;;
    2)
        if [[ "$OSTYPE" != "darwin"* ]]; then
            echo "❌ iOS chỉ chạy được trên macOS"
            exit 1
        fi
        echo "🍎 Starting iOS..."
        npm start &
        METRO_PID=$!
        echo "⏳ Đợi Metro khởi động..."
        sleep 5
        npm run ios
        ;;
    3)
        echo "📦 Starting Metro bundler..."
        npm start
        ;;
    *)
        echo "❌ Lựa chọn không hợp lệ"
        exit 1
        ;;
esac
