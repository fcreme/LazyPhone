import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { TerminalText } from './TerminalText';
import { colors } from '../../theme/colors';

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({ message = 'Loading...', fullScreen }: LoadingSpinnerProps) {
  return (
    <View style={[styles.container, fullScreen && styles.fullScreen]}>
      <ActivityIndicator size="small" color={colors.cyan} />
      <TerminalText dim size={12}>{message}</TerminalText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 8,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
