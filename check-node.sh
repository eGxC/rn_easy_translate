#!/bin/bash

echo "🔍 Kiểm tra Node.js version..."
echo ""

CURRENT_NODE_VERSION=$(node --version | sed 's/v//')
REQUIRED_VERSION="20.19.4"

echo "📦 Node.js hiện tại: v$CURRENT_NODE_VERSION"
echo "✅ Node.js yêu cầu: >= v$REQUIRED_VERSION"
echo ""

# Function to compare versions
version_compare() {
    if [[ $1 == $2 ]]; then
        return 0
    fi
    local IFS=.
    local i ver1=($1) ver2=($2)
    for ((i=${#ver1[@]}; i<${#ver2[@]}; i++)); do
        ver1[i]=0
    done
    for ((i=0; i<${#ver1[@]}; i++)); do
        if [[ -z ${ver2[i]} ]]; then
            ver2[i]=0
        fi
        if ((10#${ver1[i]} > 10#${ver2[i]})); then
            return 1
        fi
        if ((10#${ver1[i]} < 10#${ver2[i]})); then
            return 2
        fi
    done
    return 0
}

version_compare $CURRENT_NODE_VERSION $REQUIRED_VERSION
result=$?

if [ $result -eq 2 ]; then
    echo "❌ Node.js version quá thấp!"
    echo ""
    echo "📋 Hướng dẫn nâng cấp:"
    echo ""

    # Check if nvm is installed
    if command -v nvm &> /dev/null; then
        echo "✨ NVM đã được cài đặt! Chạy:"
        echo "   nvm install 22"
        echo "   nvm use 22"
    else
        echo "📦 Cài đặt NVM (Node Version Manager):"
        echo "   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
        echo "   source ~/.bashrc  # hoặc ~/.zshrc"
        echo "   nvm install 22"
        echo "   nvm use 22"
        echo ""
        echo "🍺 Hoặc dùng Homebrew (macOS):"
        echo "   brew update"
        echo "   brew upgrade node"
        echo ""
        echo "🌐 Hoặc download từ: https://nodejs.org/"
    fi
    echo ""
    echo "⚠️  Sau khi nâng cấp, chạy lại:"
    echo "   rm -rf node_modules package-lock.json"
    echo "   npm install --legacy-peer-deps"
    echo "   npm start"
    exit 1
else
    echo "✅ Node.js version đủ yêu cầu!"
    echo ""
    echo "🚀 Có thể chạy project:"
    echo "   npm start"
    echo ""
    echo "📱 Trong terminal khác:"
    echo "   npm run android  # Android"
    echo "   npm run ios      # iOS (macOS only)"
    exit 0
fi
