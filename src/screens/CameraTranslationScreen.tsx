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

export const CameraTranslationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('vi');

  const handleTakePhoto = async () => {
    setIsProcessing(true);
    try {
      // TODO: Integrate with react-native-vision-camera
      console.log('Taking photo...');
      // Simulate OCR
      setTimeout(() => {
        setCapturedImage('photo-path');
        setExtractedText('Sample text extracted from image');
        setIsProcessing(false);
      }, 2000);
    } catch (error) {
      console.error('Camera error:', error);
      setIsProcessing(false);
    }
  };

  const handleChooseFromGallery = async () => {
    // TODO: Implement gallery picker
    console.log('Choose from gallery');
  };

  const handleTranslate = async () => {
    if (!extractedText.trim()) return;

    setIsProcessing(true);
    try {
      // TODO: Integrate with translation API
      setTranslatedText(`[${targetLang}] ${extractedText}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setCapturedImage(null);
    setExtractedText('');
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
          <Text style={styles.title}>Dịch Hình Ảnh</Text>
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

        {/* Camera Preview */}
        {!capturedImage ? (
          <View style={styles.cameraSection}>
            <View style={styles.cameraPlaceholder}>
              <Text style={styles.cameraIcon}>📸</Text>
              <Text style={styles.cameraLabel}>Không có ảnh</Text>
            </View>

            <View style={styles.buttonsGroup}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleTakePhoto}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.buttonIcon}>📷</Text>
                    <Text style={styles.buttonText}>Chụp Ảnh</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleChooseFromGallery}
              >
                <Text style={styles.secondaryIcon}>🖼</Text>
                <Text style={styles.secondaryText}>Từ Thư Viện</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.imageSection}>
            <View style={styles.imageContainer}>
              <Text style={styles.imageIcon}>🖼</Text>
              <Text style={styles.imageLabel}>Ảnh đã chụp</Text>
            </View>
          </View>
        )}

        {/* Extracted Text */}
        {extractedText && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Văn bản trích xuất</Text>
            <View style={styles.textCard}>
              <Text style={styles.cardText}>{extractedText}</Text>
            </View>

            <TouchableOpacity
              style={styles.translateButton}
              onPress={handleTranslate}
              disabled={isProcessing}
            >
              {isProcessing ? (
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

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>📋</Text>
                <Text style={styles.actionText}>Sao chép</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleClear}
              >
                <Text style={styles.actionIcon}>🗑</Text>
                <Text style={styles.actionText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Tips */}
        <View style={styles.section}>
          <Text style={styles.tipsTitle}>Mẹo sử dụng</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Đặt ảnh trong ánh sáng tốt</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Giữ ảnh ở góc 90 độ</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>Tránh ảnh mờ hoặc bị cắt</Text>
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
  cameraSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  cameraPlaceholder: {
    backgroundColor: '#1A2A3A',
    borderRadius: 16,
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#2A3A4A',
    borderStyle: 'dashed',
  },
  cameraIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  cameraLabel: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500',
  },
  buttonsGroup: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#137fec',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonIcon: {
    fontSize: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  secondaryIcon: {
    fontSize: 20,
  },
  secondaryText: {
    color: '#137fec',
    fontSize: 16,
    fontWeight: '700',
  },
  imageSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  imageContainer: {
    backgroundColor: '#1A2A3A',
    borderRadius: 16,
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  imageLabel: {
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
  actionButton: {
    flex: 1,
    backgroundColor: '#1A2A3A',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    fontSize: 24,
  },
  actionText: {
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
