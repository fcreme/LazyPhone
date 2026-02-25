import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Star, GitFork, Circle } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';
import { formatRelativeTime, formatNumber, getLanguageColor } from '../../utils/formatters';
import type { Repository } from '../../types/github';

interface RepoCardProps {
  repo: Repository;
  onPress: () => void;
}

export function RepoCard({ repo, onPress }: RepoCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <TerminalText bold color={colors.cyan} size={14} numberOfLines={1}>
          {repo.name}
        </TerminalText>
        {repo.private && (
          <View style={styles.privateBadge}>
            <TerminalText size={9} color={colors.muted}>PRIVATE</TerminalText>
          </View>
        )}
      </View>
      {repo.description && (
        <TerminalText dim size={12} numberOfLines={2} style={styles.description}>
          {repo.description}
        </TerminalText>
      )}
      <View style={styles.footer}>
        {repo.language && (
          <View style={styles.stat}>
            <Circle size={10} color={getLanguageColor(repo.language)} fill={getLanguageColor(repo.language)} />
            <TerminalText dim size={11}>{repo.language}</TerminalText>
          </View>
        )}
        <View style={styles.stat}>
          <Star size={12} color={colors.muted} />
          <TerminalText dim size={11}>{formatNumber(repo.stargazers_count)}</TerminalText>
        </View>
        <View style={styles.stat}>
          <GitFork size={12} color={colors.muted} />
          <TerminalText dim size={11}>{formatNumber(repo.forks_count)}</TerminalText>
        </View>
        <TerminalText dim size={11}>{formatRelativeTime(repo.updated_at)}</TerminalText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  privateBadge: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  description: {
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
