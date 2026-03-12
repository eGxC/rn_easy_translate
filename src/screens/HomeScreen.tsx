import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';

interface Feature {
  id: 'text' | 'voice' | 'camera' | 'conversation';
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: [string, string];
}

const FEATURES: Feature[] = [
  {
    id: 'text',
    title: 'Text',
    description: 'Dịch văn bản',
    icon: 'text',
    color: '#137fec',
    gradient: ['#0066ff', '#0052cc'],
  },
  {
    id: 'voice',
    title: 'Voice',
    description: 'Dịch giọng nói',
    icon: 'microphone',
    color: '#5865F2',
    gradient: ['#5865F2', '#4752C4'],
  },
  {
    id: 'camera',
    title: 'Camera',
    description: 'Dịch hình ảnh',
    icon: 'camera',
    color: '#9C27B0',
    gradient: ['#9C27B0', '#7B1FA2'],
  },
  {
    id: 'conversation',
    title: 'Conversation',
    description: 'Hội thoại',
    icon: 'chat',
    color: '#00BCD4',
    gradient: ['#00BCD4', '#0097A7'],
  },
];

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedSourceLang, setSelectedSourceLang] = useState('en');
  const [selectedTargetLang, setSelectedTargetLang] = useState('vi');

  const handleFeaturePress = (featureId: string) => {
    const routes: Record<string, string> = {
      text: 'TextTranslation',
      voice: 'VoiceTranslation',
      camera: 'CameraTranslation',
      conversation: 'ConversationTranslation',
    };

    if (routes[featureId]) {
      navigation.navigate(routes[featureId]);
    }
  };

  const renderFeatureCard = ({ item }: { item: Feature }) => (
    <TouchableOpacity
      style={[styles.featureCard, { backgroundColor: item.color }]}
      onPress={() => handleFeaturePress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.featureIconWrapper}>
        <Text style={styles.featureIcon}>{getIconEmoji(item.id)}</Text>
      </View>
      <Text style={styles.featureTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>EasyTranslate AI</Text>
            <Text style={styles.subGreeting}>Chào mừng trở lại</Text>
          </View>
          <TouchableOpacity style={styles.historyButton}>
            <Text style={styles.historyIcon}>⏱</Text>
          </TouchableOpacity>
        </View>

        {/* Translation Card */}
        <View style={styles.translationCard}>
          {/* Language Selector */}
          <View style={styles.languageBar}>
            <TouchableOpacity style={styles.languageButton}>
              <Text style={styles.languageText}>English</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.swapButton}>
              <Text style={styles.swapIcon}>⇄</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.languageButton, styles.targetLang]}>
              <Text style={[styles.languageText, styles.targetLangText]}>Vietnamese</Text>
            </TouchableOpacity>
          </View>

          {/* Text Input */}
          <View style={styles.inputSection}>
            <Text
              style={styles.placeholder}
              numberOfLines={1}
            >
              Nhập văn bản để dịch...
            </Text>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <TouchableOpacity>
                <Text style={styles.actionIcon}>📋</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.translateButton}>
                <Text style={styles.translateText}>Dịch</Text>
                <Text style={styles.translateArrow}>→</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={styles.featuresTitle}>Chế độ dịch</Text>
          <FlatList
            data={FEATURES}
            renderItem={renderFeatureCard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.featureRow}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

function getIconEmoji(id: string): string {
  const icons: Record<string, string> = {
    text: '📝',
    voice: '🎤',
    camera: '📸',
    conversation: '💬',
  };
  return icons[id] || '✨';
}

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
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subGreeting: {
    fontSize: 14,
    color: '#888888',
    marginTop: 4,
  },
  historyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1A2A3A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyIcon: {
    fontSize: 20,
  },
  translationCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: '#1A2A3A',
    borderRadius: 16,
    overflow: 'hidden',
  },
  languageBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#0F1A26',
    borderBottomWidth: 1,
    borderBottomColor: '#2A3A4A',
  },
  languageButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#137fec',
  },
  languageText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  targetLang: {
    backgroundColor: 'transparent',
  },
  targetLangText: {
    color: '#888888',
  },
  swapButton: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swapIcon: {
    fontSize: 18,
    color: '#888888',
  },
  inputSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 120,
    justifyContent: 'space-between',
  },
  placeholder: {
    color: '#666666',
    fontSize: 16,
    lineHeight: 24,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
  },
  translateButton: {
    backgroundColor: '#137fec',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  translateText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  translateArrow: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  featuresTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#666666',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  featureRow: {
    justifyContent: 'space-between',
    gap: 12,
  },
  featureCard: {
    flex: 1,
    height: 140,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  featureIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },
});
