import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { CircleDot, MessageSquare } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { Badge } from '../ui/Badge';
import { colors } from '../../theme/colors';
import { formatRelativeTime } from '../../utils/formatters';
import type { Issue } from '../../types/github';

interface IssueCardProps {
  issue: Issue;
  onPress: () => void;
}

export function IssueCard({ issue, onPress }: IssueCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconCol}>
        <CircleDot
          size={16}
          color={issue.state === 'open' ? colors.green : colors.red}
        />
      </View>
      <View style={styles.content}>
        <TerminalText size={13} bold numberOfLines={2}>
          {issue.title}
        </TerminalText>
        <View style={styles.labels}>
          {issue.labels.map((label) => (
            <Badge key={label.id} label={label.name} color={`#${label.color}`} />
          ))}
        </View>
        <View style={styles.meta}>
          <TerminalText dim size={11}>#{issue.number}</TerminalText>
          <TerminalText dim size={11}>{issue.user.login}</TerminalText>
          <TerminalText dim size={11}>{formatRelativeTime(issue.updated_at)}</TerminalText>
          {issue.comments > 0 && (
            <View style={styles.stat}>
              <MessageSquare size={10} color={colors.muted} />
              <TerminalText dim size={11}>{issue.comments}</TerminalText>
            </View>
          )}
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
  labels: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
});
