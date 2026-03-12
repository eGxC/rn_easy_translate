import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

interface LanguageBarProps {
  sourceLang: string;
  targetLang: string;
  onSwap: () => void;
  onSourcePress: () => void;
  onTargetPress: () => void;
  style?: ViewStyle;
}

/**
 * Reusable Language Selection Bar
 * Used across translation screens (text, voice, camera)
 */
export const LanguageBar: React.FC<LanguageBarProps> = ({
  sourceLang,
  targetLang,
  onSwap,
  onSourcePress,
  onTargetPress,
  style,
}) => (
  <View style={[styles.languageBar, style]}>
    <TouchableOpacity
      style={styles.langButton}
      onPress={onSourcePress}
      activeOpacity={0.7}
    >
      <Text style={styles.langButtonText}>{sourceLang.toUpperCase()}</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.swapButton}
      onPress={onSwap}
      activeOpacity={0.7}
    >
      <Text style={styles.swapIcon}>⇄</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.langButton}
      onPress={onTargetPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.langButtonText, styles.targetLangButton]}>
        {targetLang.toUpperCase()}
      </Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  languageBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    padding: 8,
  },
  langButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#137fec',
    justifyContent: 'center',
    alignItems: 'center',
  },
  langButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  targetLangButton: {
    backgroundColor: 'transparent',
    color: '#888888',
  },
  swapButton: {
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swapIcon: {
    fontSize: 18,
    color: '#888888',
  },
});
