import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { LanguageBar } from '../components';
import type { HomeStackParamList } from '../types/navigation';

export const VoiceTranslationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const [isListening, setIsListening] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('vi');

  const handleStartListening = async () => {
    setIsListening(true);
    try {
      // TODO: Integrate with react-native-voice
      console.log('Start listening...');
      // Simulate listening
      setTimeout(() => {
        setRecognizedText('Hello, how are you?');
        setIsListening(false);
      }, 2000);
    } catch (error) {
      console.error('Voice error:', error);
      setIsListening(false);
    }
  };

  const handleTranslate = async () => {
    if (!recognizedText.trim()) return;

    setIsTranslating(true);
    try {
      // TODO: Integrate with translation API
      setTranslatedText(`[${targetLang}] ${recognizedText}`);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSpeak = async () => {
    if (!translatedText.trim()) return;
    // TODO: Integrate with react-native-tts
    console.log('Speaking:', translatedText);
  };

  const handleClear = () => {
    setRecognizedText('');
    setTranslatedText('');
  };

  const handleSwapLanguages = useCallback(() => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  }, [sourceLang, targetLang]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Quay lại</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Dịch Giọng Nói</Text>
          <View style={{ width: 60 }} />
        </View>

        {/* Language Selector */}
        <View style={styles.languageSection}>
          <LanguageBar
            sourceLang={sourceLang}
            targetLang={targetLang}
            onSwap={handleSwapLanguages}
            onSourcePress={() => navigation.navigate('LanguageSelector', { type: 'source', onSelect: setSourceLang })}
            onTargetPress={() => navigation.navigate('LanguageSelector', { type: 'target', onSelect: setTargetLang })}
          />
        </View>

        {/* Microphone Section */}
        <View style={styles.micSection}>
          <View style={styles.micContainer}>
            <TouchableOpacity
              style={[
                styles.micButton,
                isListening && styles.micButtonActive,
              ]}
              onPress={handleStartListening}
              disabled={isListening}
            >
              {isListening ? (
                <ActivityIndicator color="#FFFFFF" size="large" />
              ) : (
                <Text style={styles.micIcon}>🎤</Text>
              )}
            </TouchableOpacity>
            <Text style={styles.micLabel}>
              {isListening ? 'Đang nghe...' : 'Nhấn để nói'}
            </Text>
          </View>
        </View>

        {/* Recognized Text */}
        {recognizedText && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Văn bản nhận dạng</Text>
            <View style={styles.textCard}>
              <Text style={styles.cardText}>{recognizedText}</Text>
            </View>

            {/* Translate Button */}
            <TouchableOpacity
              style={styles.translateButton}
              onPress={handleTranslate}
              disabled={isTranslating}
            >
              {isTranslating ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.translateButtonText}>Dịch</Text>
                  <Text style={styles.translateArrow}>→</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Translated Text */}
        {translatedText && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bản dịch</Text>
            <View style={[styles.textCard, styles.translatedCard]}>
              <Text style={styles.cardText}>{translatedText}</Text>
            </View>

            {/* Actions */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.speakerButton}
                onPress={handleSpeak}
              >
                <Text style={styles.speakerIcon}>🔊</Text>
                <Text style={styles.speakerText}>Nghe</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.copyButton}
                onPress={() => console.log('Copy')}
              >
                <Text style={styles.copyIcon}>📋</Text>
                <Text style={styles.copyText}>Sao chép</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClear}
              >
                <Text style={styles.clearIcon}>🗑</Text>
                <Text style={styles.clearText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.tipsTitle}>Mẹo sử dụng</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Nói rõ ràng và từ từ</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Tránh tiếng ồn xung quanh</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Sử dụng kết nối internet ổn định</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101922',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    color: '#137fec',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  languageSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  micSection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  micContainer: {
    alignItems: 'center',
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#137fec',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  micButtonActive: {
    backgroundColor: '#0052cc',
  },
  micIcon: {
    fontSize: 60,
  },
  micLabel: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textCard: {
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  translatedCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#137fec',
  },
  cardText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
  },
  translateButton: {
    backgroundColor: '#137fec',
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  translateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  translateArrow: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  speakerButton: {
    flex: 1,
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 8,
  },
  speakerIcon: {
    fontSize: 24,
  },
  speakerText: {
    color: '#137fec',
    fontSize: 12,
    fontWeight: '600',
  },
  copyButton: {
    flex: 1,
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 8,
  },
  copyIcon: {
    fontSize: 24,
  },
  copyText: {
    color: '#137fec',
    fontSize: 12,
    fontWeight: '600',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 8,
  },
  clearIcon: {
    fontSize: 24,
  },
  clearText: {
    color: '#137fec',
    fontSize: 12,
    fontWeight: '600',
  },
  tipsTitle: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipBullet: {
    color: '#137fec',
    fontSize: 16,
    marginRight: 12,
    fontWeight: '700',
  },
  tipText: {
    color: '#CCCCCC',
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
});
