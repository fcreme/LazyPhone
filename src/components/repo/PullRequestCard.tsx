import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { GitPullRequest, MessageSquare } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { Badge } from '../ui/Badge';
import { colors } from '../../theme/colors';
import { formatRelativeTime } from '../../utils/formatters';
import type { PullRequest } from '../../types/github';

interface PullRequestCardProps {
  pr: PullRequest;
  onPress: () => void;
}

function getPRStatus(pr: PullRequest): { variant: 'open' | 'merged' | 'closed' | 'draft'; label: string } {
  if (pr.merged) return { variant: 'merged', label: 'Merged' };
  if (pr.draft) return { variant: 'draft', label: 'Draft' };
  if (pr.state === 'closed') return { variant: 'closed', label: 'Closed' };
  return { variant: 'open', label: 'Open' };
}

export function PullRequestCard({ pr, onPress }: PullRequestCardProps) {
  const status = getPRStatus(pr);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconCol}>
        <GitPullRequest
          size={16}
          color={status.variant === 'merged' ? colors.purple :
                 status.variant === 'open' ? colors.green : colors.red}
        />
      </View>
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <TerminalText size={13} bold numberOfLines={2} style={styles.title}>
            {pr.title}
          </TerminalText>
          <Badge label={status.label} variant={status.variant} />
        </View>
        <View style={styles.meta}>
          <TerminalText dim size={11}>#{pr.number}</TerminalText>
          {pr.user && (
            <>
              <Image source={{ uri: pr.user.avatar_url }} style={styles.avatar} />
              <TerminalText dim size={11}>{pr.user.login}</TerminalText>
            </>
          )}
          <TerminalText dim size={11}>{formatRelativeTime(pr.updated_at)}</TerminalText>
          {pr.comments > 0 && (
            <View style={styles.stat}>
              <MessageSquare size={10} color={colors.muted} />
              <TerminalText dim size={11}>{pr.comments}</TerminalText>
            </View>
          )}
        </View>
        <View style={styles.branchInfo}>
          <TerminalText size={10} color={colors.cyan}>{pr.head.ref}</TerminalText>
          <TerminalText dim size={10}>{' -> '}</TerminalText>
          <TerminalText size={10} color={colors.cyan}>{pr.base.ref}</TerminalText>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconCol: {
    paddingTop: 2,
    paddingRight: 10,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  title: {
    flex: 1,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  branchInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
