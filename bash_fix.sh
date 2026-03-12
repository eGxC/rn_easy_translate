#!/usr/bin/env bash

echo "=== 🧹 Cleaning old RN CLI & Metro for RN 0.83.x ==="

echo "👉 Removing old Community CLI packages..."
pnpm remove @react-native-community/cli \
  @react-native-community/cli-platform-android \
  @react-native-community/cli-platform-ios \
  @react-native-community/cli-plugin || true

echo "👉 Removing old Metro packages if exist..."
pnpm remove metro metro-config metro-core metro-runtime || true

echo "👉 Removing deprecated CLI plugins from config (if any)..."
rm -f react-native.config.js # optional, only if you don't need it

echo "👉 Removing node_modules & lock file..."
rm -rf node_modules
rm -f pnpm-lock.yaml package-lock.json yarn.lock

echo "👉 Ensuring pnpm hoisting to avoid nested deps crash..."
echo "shamefully-hoist=true" > .npmrc

echo "👉 Reinstalling dependencies..."
pnpm install

echo "=========================================="
echo "🔥 DONE. Now run RN 0.83 like this:"
echo "   npx react-native start"
echo "   npx react-native run-android"
echo "   npx react-native run-ios"
echo "=========================================="
