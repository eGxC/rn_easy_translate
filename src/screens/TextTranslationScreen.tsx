import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useTranslationStore } from '../store/useTranslationStore';
import { LanguageBar } from '../components';
import type { HomeStackParamList } from '../types/navigation';

interface TranslationResult {
  original: string;
  translated: string;
  timestamp: number;
}

export const TextTranslationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const { t } = useTranslation();
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('vi');
  const [history, setHistory] = useState<TranslationResult[]>([]);

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      // TODO: Integrate with actual translation API
      const result = `[${targetLang}] Translated: ${inputText}`;
      setOutputText(result);

      setHistory((prev) => [
        {
          original: inputText,
          translated: result,
          timestamp: Date.now(),
        },
        ...prev.slice(0, 9),
      ]);
    } catch (error) {
      console.error('Translation error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, targetLang]);

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (outputText) {
      setInputText(outputText);
      setOutputText(inputText);
    }
  };

  const handleCopy = (text: string) => {
    // TODO: Implement clipboard
    console.log('Copy:', text);
  };

  const handlePaste = async () => {
    // TODO: Implement paste from clipboard
    console.log('Paste');
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backButton}>← Quay lại</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Dịch Văn Bản</Text>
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

        {/* Input Section */}
        <View style={styles.section}>
          <View style={styles.inputCard}>
            <TextInput
              style={styles.textInput}
              placeholder="Nhập văn bản để dịch..."
              placeholderTextColor="#666666"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={5000}
            />
            <View style={styles.inputFooter}>
              <TouchableOpacity onPress={handlePaste}>
                <Text style={styles.actionButton}>📋 Dán</Text>
              </TouchableOpacity>
              <Text style={styles.charCount}>{inputText.length}/5000</Text>
            </View>
          </View>
        </View>

        {/* Translate Button */}
        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={styles.translateButton}
            onPress={handleTranslate}
            disabled={isLoading || !inputText.trim()}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.translateButtonText}>Dịch</Text>
                <Text style={styles.translateArrow}>→</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Output Section */}
        {outputText && (
          <View style={styles.section}>
            <View style={styles.outputCard}>
              <Text style={styles.outputText}>{outputText}</Text>
              <View style={styles.outputFooter}>
                <TouchableOpacity onPress={() => handleCopy(outputText)}>
                  <Text style={styles.actionButton}>📋 Sao chép</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleClear}>
                  <Text style={styles.actionButton}>🗑 Xóa</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lịch sử gần đây</Text>
            <FlatList
              data={history}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.historyItem}
                  onPress={() => setInputText(item.original)}
                >
                  <View style={styles.historyContent}>
                    <Text style={styles.historyText} numberOfLines={1}>
                      {item.original}
                    </Text>
                    <Text style={styles.historySubtext}>
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </Text>
                  </View>
                  <Text style={styles.historyArrow}>→</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(_, index) => index.toString()}
              scrollEnabled={false}
            />
          </View>
        )}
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
    marginBottom: 20,
  },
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
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  inputCard: {
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    padding: 16,
  },
  textInput: {
    color: '#FFFFFF',
    fontSize: 16,
    minHeight: 120,
    marginBottom: 12,
    padding: 0,
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#2A3A4A',
  },
  actionButton: {
    color: '#137fec',
    fontSize: 14,
    fontWeight: '600',
  },
  charCount: {
    color: '#666666',
    fontSize: 12,
  },
  buttonSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  translateButton: {
    backgroundColor: '#137fec',
    borderRadius: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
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
  outputCard: {
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#137fec',
  },
  outputText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  outputFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#2A3A4A',
  },
  sectionTitle: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A2A3A',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  historyContent: {
    flex: 1,
  },
  historyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  historySubtext: {
    color: '#666666',
    fontSize: 12,
    marginTop: 4,
  },
  historyArrow: {
    color: '#137fec',
    fontSize: 16,
  },
});
