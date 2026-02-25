import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Inbox } from 'lucide-react-native';
import { TerminalText } from './TerminalText';
import { colors } from '../../theme/colors';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message?: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {icon || <Inbox size={40} color={colors.muted} />}
      <TerminalText size={16} color={colors.muted}>{title}</TerminalText>
      {message && <TerminalText size={12} dim>{message}</TerminalText>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 12,
  },
});
