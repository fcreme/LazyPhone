import React from 'react';
import { View, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MapPin, Link as LinkIcon, Calendar, LogOut } from 'lucide-react-native';
import { TerminalText } from '../../src/components/ui/TerminalText';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { colors } from '../../src/theme/colors';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { formatRelativeTime } from '../../src/utils/formatters';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  if (!user) return <LoadingSpinner fullScreen />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TerminalText bold size={18} color={colors.green}>
          {'>'} Profile
        </TerminalText>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
          <TerminalText bold size={20}>{user.name || user.login}</TerminalText>
          <TerminalText dim size={14}>@{user.login}</TerminalText>
          {user.bio && (
            <TerminalText dim size={12} style={styles.bio}>{user.bio}</TerminalText>
          )}
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <TerminalText bold size={16}>{user.public_repos}</TerminalText>
            <TerminalText dim size={11}>Repos</TerminalText>
          </View>
          <View style={styles.stat}>
            <TerminalText bold size={16}>{user.followers}</TerminalText>
            <TerminalText dim size={11}>Followers</TerminalText>
          </View>
          <View style={styles.stat}>
            <TerminalText bold size={16}>{user.following}</TerminalText>
            <TerminalText dim size={11}>Following</TerminalText>
          </View>
        </View>

        <View style={styles.info}>
          <View style={styles.infoRow}>
            <Calendar size={14} color={colors.muted} />
            <TerminalText dim size={12}>
              Joined {formatRelativeTime(user.created_at)}
            </TerminalText>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={16} color={colors.red} />
          <TerminalText color={colors.red} size={14}>Logout</TerminalText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  content: {
    padding: 16,
    gap: 24,
  },
  profileHeader: {
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.border,
  },
  bio: {
    textAlign: 'center',
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: 16,
  },
  stat: {
    alignItems: 'center',
    gap: 4,
  },
  info: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.red,
    borderRadius: 6,
    marginTop: 16,
  },
});
