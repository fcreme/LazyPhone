import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Github } from 'lucide-react-native';
import { TerminalText } from '../src/components/ui/TerminalText';
import { colors } from '../src/theme/colors';
import { useAuthStore } from '../src/stores/useAuthStore';
import { useGitHubAuthRequest, exchangeCodeForToken } from '../src/api/auth';

export default function LoginScreen() {
  const router = useRouter();
  const setToken = useAuthStore((s) => s.setToken);
  const { request, response, promptAsync } = useGitHubAuthRequest();

  useEffect(() => {
    if (response?.type === 'success') {
      const { code } = response.params;
      handleCodeExchange(code);
    }
  }, [response]);

  async function handleCodeExchange(code: string) {
    try {
      const token = await exchangeCodeForToken(code);
      await setToken(token);
      router.replace('/(tabs)/repos');
    } catch (error) {
      console.error('Auth failed:', error);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logo}>
          <TerminalText size={28} bold color={colors.green}>
            {'>'} LazyPhone
          </TerminalText>
          <TerminalText size={12} dim style={styles.tagline}>
            GitHub client for your terminal brain
          </TerminalText>
        </View>

        <View style={styles.terminal}>
          <TerminalText size={12} dim>$ git remote -v</TerminalText>
          <TerminalText size={12} color={colors.cyan}>origin  github.com (fetch)</TerminalText>
          <TerminalText size={12} dim>$ lazyphone --connect</TerminalText>
          <TerminalText size={12} color={colors.yellow}>Waiting for authentication...</TerminalText>
        </View>

        <TouchableOpacity
          style={[styles.loginButton, !request && styles.loginButtonDisabled]}
          onPress={() => promptAsync()}
          disabled={!request}
          activeOpacity={0.8}
        >
          <Github size={20} color={colors.bg} />
          <TerminalText size={14} bold color={colors.bg}>
            Sign in with GitHub
          </TerminalText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 32,
  },
  logo: {
    alignItems: 'center',
    gap: 8,
  },
  tagline: {
    textAlign: 'center',
  },
  terminal: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: 16,
    width: '100%',
    gap: 6,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.text,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 6,
    width: '100%',
    justifyContent: 'center',
  },
  loginButtonDisabled: {
    opacity: 0.5,
  },
});
