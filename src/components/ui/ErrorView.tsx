import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { TerminalText } from './TerminalText';
import { colors } from '../../theme/colors';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={styles.container}>
      <AlertTriangle size={32} color={colors.red} />
      <TerminalText color={colors.red} size={14}>{message}</TerminalText>
      {onRetry && (
        <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
          <TerminalText color={colors.cyan} size={12}>Retry</TerminalText>
        </TouchableOpacity>
      )}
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
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.cyan,
    borderRadius: 4,
    marginTop: 8,
  },
});
