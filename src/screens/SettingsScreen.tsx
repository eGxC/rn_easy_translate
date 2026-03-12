import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import type { RootStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/useAuthStore';

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { user, signOut } = useAuthStore();
  const [autoPlayAudio, setAutoPlayAudio] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top AppBar */}
      <View style={styles.appBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleGoBack}
          activeOpacity={0.6}
        >
          <MaterialIcons name="arrow_back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>Cài đặt</Text>
        <View style={styles.spacer} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        {/* Profile Header */}
        {user && (
          <View style={styles.profileCard}>
            <View style={styles.profileTop}>
              <View style={styles.profileLeft}>
                {user.avatar ? (
                  <Image
                    source={{ uri: user.avatar }}
                    style={styles.avatar}
                  />
                ) : (
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {user.name?.charAt(0).toUpperCase() || 'A'}
                    </Text>
                  </View>
                )}
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>{user.name || 'Nguyễn Văn A'}</Text>
                  <Text style={styles.profileEmail}>{user.email || 'nguyen.a@email.com'}</Text>
                </View>
              </View>
              <View style={styles.planBadge}>
                <Text style={styles.planBadgeText}>Free</Text>
              </View>
            </View>

            {/* Upgrade Button */}
            <TouchableOpacity
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#137fec', '#0066cc']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.upgradeButton}
              >
                <View style={styles.upgradeLeft}>
                  <MaterialIcons name="diamond" size={20} color="#ffffff" />
                  <Text style={styles.upgradeText}>Nâng cấp EasyTranslate Pro</Text>
                </View>
                <MaterialIcons name="arrow_forward" size={18} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* Section: Dịch thuật */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dịch thuật</Text>
          <View style={styles.sectionContent}>
            {/* Item 1: Quản lý gói Offline */}
            <TouchableOpacity
              style={[styles.settingItem, styles.settingItemBorder]}
              activeOpacity={0.6}
            >
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.blueIconBox]}>
                  <MaterialIcons
                    name="download_for_offline"
                    size={24}
                    color="#137fec"
                  />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>Quản lý gói Offline</Text>
                  <Text style={styles.itemSubtitle}>3 ngôn ngữ đã tải</Text>
                </View>
              </View>
              <MaterialIcons
                name="chevron_right"
                size={24}
                color="#94a3b8"
              />
            </TouchableOpacity>

            {/* Item 2: Giọng đọc */}
            <TouchableOpacity
              style={[styles.settingItem, styles.settingItemBorder]}
              activeOpacity={0.6}
            >
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.blueIconBox]}>
                  <MaterialIcons
                    name="record_voice_over"
                    size={24}
                    color="#137fec"
                  />
                </View>
                <Text style={styles.itemTitle}>Giọng đọc</Text>
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.itemSubtitle}>Mặc định</Text>
                <MaterialIcons
                  name="chevron_right"
                  size={24}
                  color="#94a3b8"
                />
              </View>
            </TouchableOpacity>

            {/* Item 3: Tự động phát âm - Toggle */}
            <View style={[styles.settingItem, styles.settingItemBorder]}>
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.blueIconBox]}>
                  <MaterialIcons
                    name="volume_up"
                    size={24}
                    color="#137fec"
                  />
                </View>
                <Text style={styles.itemTitle}>Tự động phát âm</Text>
              </View>
              <Switch
                value={autoPlayAudio}
                onValueChange={setAutoPlayAudio}
                trackColor={{ false: '#cbd5e1', true: '#137fec' }}
                thumbColor="#ffffff"
              />
            </View>

            {/* Item 4: Hiển thị Subtitle Overlay - Toggle */}
            <View style={styles.settingItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.blueIconBox]}>
                  <MaterialIcons
                    name="subtitles"
                    size={24}
                    color="#137fec"
                  />
                </View>
                <Text style={styles.itemTitle}>Hiển thị Subtitle Overlay</Text>
              </View>
              <Switch
                value={showSubtitle}
                onValueChange={setShowSubtitle}
                trackColor={{ false: '#cbd5e1', true: '#137fec' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>
        </View>

        {/* Section: Cài đặt chung */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cài đặt chung</Text>
          <View style={styles.sectionContent}>
            {/* Item 1: Thông báo */}
            <TouchableOpacity
              style={[styles.settingItem, styles.settingItemBorder]}
              activeOpacity={0.6}
            >
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.purpleIconBox]}>
                  <MaterialIcons
                    name="notifications"
                    size={24}
                    color="#a855f7"
                  />
                </View>
                <Text style={styles.itemTitle}>Thông báo</Text>
              </View>
              <MaterialIcons
                name="chevron_right"
                size={24}
                color="#94a3b8"
              />
            </TouchableOpacity>

            {/* Item 2: Giao diện */}
            <View style={styles.settingItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.purpleIconBox]}>
                  <MaterialIcons
                    name="dark_mode"
                    size={24}
                    color="#a855f7"
                  />
                </View>
                <Text style={styles.itemTitle}>Giao diện</Text>
              </View>
              <View style={styles.itemRight}>
                <Text style={styles.itemSubtitle}>Hệ thống</Text>
                <MaterialIcons
                  name="chevron_right"
                  size={24}
                  color="#94a3b8"
                />
              </View>
            </View>
          </View>
        </View>

        {/* Section: Hỗ trợ & Thông tin */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hỗ trợ &amp; Thông tin</Text>
          <View style={styles.sectionContent}>
            {/* Item 1: Trợ giúp & Phản hồi */}
            <TouchableOpacity
              style={[styles.settingItem, styles.settingItemBorder]}
              activeOpacity={0.6}
            >
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.tealIconBox]}>
                  <MaterialIcons
                    name="help"
                    size={24}
                    color="#14b8a6"
                  />
                </View>
                <Text style={styles.itemTitle}>Trợ giúp &amp; Phản hồi</Text>
              </View>
              <MaterialIcons
                name="chevron_right"
                size={24}
                color="#94a3b8"
              />
            </TouchableOpacity>

            {/* Item 2: Chính sách bảo mật */}
            <View style={styles.settingItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.iconBox, styles.tealIconBox]}>
                  <MaterialIcons
                    name="verified_user"
                    size={24}
                    color="#14b8a6"
                  />
                </View>
                <Text style={styles.itemTitle}>Chính sách bảo mật</Text>
              </View>
              <MaterialIcons
                name="chevron_right"
                size={24}
                color="#94a3b8"
              />
            </View>
          </View>
        </View>

        {/* Sign Out Button */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.signOutButton}
            onPress={handleSignOut}
            activeOpacity={0.7}
          >
            <Text style={styles.signOutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>Phiên bản 2.4.0 (Build 2023)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111a22',
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#111a22',
    borderBottomWidth: 1,
    borderBottomColor: '#2a3f52',
  },
  backButton: {
    padding: 8,
    borderRadius: 50,
  },
  appBarTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  spacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  // Profile Card
  profileCard: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#1d2933',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a3f52',
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#137fec',
    marginRight: 16,
    backgroundColor: '#137fec',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94a3b8',
  },
  planBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#2a3f52',
    borderRadius: 20,
  },
  planBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#cbd5e1',
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: 16,
    paddingVertical: 0,
    borderRadius: 8,
    overflow: 'hidden',
  },
  upgradeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  // Sections
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  sectionContent: {
    backgroundColor: '#1d2933',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a3f52',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#2a3f52',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    columnGap: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94a3b8',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blueIconBox: {
    backgroundColor: 'rgba(19, 127, 236, 0.15)',
  },
  purpleIconBox: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
  },
  tealIconBox: {
    backgroundColor: 'rgba(20, 184, 166, 0.15)',
  },
  // Sign Out Button
  signOutButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: '#dc2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  // Footer
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748b',
  },
});
