import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { GitCommit } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';
import { abbreviateSha, formatRelativeTime } from '../../utils/formatters';
import type { Commit } from '../../types/github';

interface CommitItemProps {
  commit: Commit;
  onPress: () => void;
}

export function CommitItem({ commit, onPress }: CommitItemProps) {
  const message = commit.commit.message.split('\n')[0];
  const authorName = commit.commit.author.name;
  const avatarUrl = commit.author?.avatar_url;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <GitCommit size={14} color={colors.muted} />
      </View>
      <View style={styles.content}>
        <TerminalText size={13} numberOfLines={1} color={colors.text}>
          {message}
        </TerminalText>
        <View style={styles.meta}>
          {avatarUrl && <Image source={{ uri: avatarUrl }} style={styles.avatar} />}
          <TerminalText dim size={11}>{authorName}</TerminalText>
          <TerminalText dim size={11}>
            {abbreviateSha(commit.sha)}
          </TerminalText>
          <TerminalText dim size={11}>
            {formatRelativeTime(commit.commit.author.date)}
          </TerminalText>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  left: {
    paddingTop: 2,
    paddingRight: 8,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});
