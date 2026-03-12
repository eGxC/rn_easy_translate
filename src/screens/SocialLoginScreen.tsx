import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import type { RootStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/useAuthStore';
import { useOnboardingStore } from '../store/useOnboardingStore';

const { width, height } = Dimensions.get('window');

export const SocialLoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { signIn, isLoading } = useAuthStore();
  const { markLoginPromptSeen } = useOnboardingStore();
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    setError('');
    try {
      // TODO: Integrate with @react-native-google-signin
      const mockUser = {
        id: 'google_' + Date.now(),
        email: 'user@gmail.com',
        name: 'Google User',
        isPremium: false,
      };
      await signIn(mockUser.email, 'password');
      markLoginPromptSeen();
    } catch (err) {
      setError('Google sign in failed');
    }
  };

  const handleFacebookSignIn = async () => {
    setError('');
    try {
      // TODO: Integrate with react-native-fbsdk-next
      const mockUser = {
        id: 'fb_' + Date.now(),
        email: 'user@facebook.com',
        name: 'Facebook User',
        isPremium: false,
      };
      await signIn(mockUser.email, 'password');
      markLoginPromptSeen();
    } catch (err) {
      setError('Facebook sign in failed');
    }
  };

  const handleSkip = () => {
    markLoginPromptSeen();
    // Navigation happens automatically via RootNavigator screen updates
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroImageContainer}>
            <Image
              source={require('../assets/images/onboarding-hero.png')}
              style={styles.heroImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          <Text style={styles.title}>EasyTranslate AI</Text>
          <Text style={styles.subtitle}>
            Dịch ngôn ngữ từng lúc{'\n'}chỉ với một cú chạm
          </Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.buttonContainer}>
            {/* Google Sign In Button */}
            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleSignIn}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.googleIcon}>🔷</Text>
                  <Text style={styles.googleButtonText}>Google</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Facebook Sign In Button */}
            <TouchableOpacity
              style={styles.facebookButton}
              onPress={handleFacebookSignIn}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.facebookIcon}>f</Text>
                  <Text style={styles.facebookButtonText}>Facebook</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Skip Button */}
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Tiếp tục không đăng nhập</Text>
          </TouchableOpacity>

          {/* Terms */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              Bằng cách tiếp tục, bạn đồng ý với{' '}
            </Text>
            <TouchableOpacity>
              <Text style={styles.termsLink}>Điều khoản dịch vụ</Text>
            </TouchableOpacity>
            <Text style={styles.termsText}> và </Text>
            <TouchableOpacity>
              <Text style={styles.termsLink}>Chính sách bảo mật</Text>
            </TouchableOpacity>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  heroSection: {
    width: '100%',
    height: height * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  heroImageContainer: {
    width: width * 0.85,
    height: height * 0.35,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#1A2A3A',
    shadowColor: '#137fec',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  contentSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 28,
  },
  errorBox: {
    backgroundColor: 'rgba(204, 51, 51, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#CC3333',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 13,
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 14,
    marginBottom: 20,
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  googleIcon: {
    fontSize: 24,
  },
  googleButtonText: {
    color: '#101922',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#1877F2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  facebookIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  facebookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  skipButton: {
    paddingVertical: 12,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(137, 137, 137, 0.3)',
  },
  skipButtonText: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  termsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  termsText: {
    color: '#666666',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '400',
  },
  termsLink: {
    color: '#137fec',
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
