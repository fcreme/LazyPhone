import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { CheckCircle, XCircle, Clock, Loader, Ban } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';
import { formatRelativeTime } from '../../utils/formatters';
import type { WorkflowRun } from '../../types/github';

interface ActionRunCardProps {
  run: WorkflowRun;
  onPress: () => void;
}

function getStatusIcon(run: WorkflowRun) {
  if (run.status === 'in_progress' || run.status === 'queued') {
    return <Loader size={16} color={colors.yellow} />;
  }
  switch (run.conclusion) {
    case 'success': return <CheckCircle size={16} color={colors.green} />;
    case 'failure': return <XCircle size={16} color={colors.red} />;
    case 'cancelled': return <Ban size={16} color={colors.muted} />;
    default: return <Clock size={16} color={colors.muted} />;
  }
}

export function ActionRunCard({ run, onPress }: ActionRunCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconCol}>{getStatusIcon(run)}</View>
      <View style={styles.content}>
        <TerminalText size={13} bold numberOfLines={1}>
          {run.name}
        </TerminalText>
        <View style={styles.meta}>
          <TerminalText dim size={11}>{run.head_branch}</TerminalText>
          <TerminalText dim size={11}>#{run.run_number}</TerminalText>
          <TerminalText dim size={11}>{run.event}</TerminalText>
          <TerminalText dim size={11}>{formatRelativeTime(run.created_at)}</TerminalText>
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
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
});
