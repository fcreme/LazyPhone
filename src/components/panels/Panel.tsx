import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';

interface PanelProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  rightAction?: React.ReactNode;
}

export function Panel({ title, subtitle, children, rightAction }: PanelProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TerminalText bold color={colors.cyan} size={12}>
            {title.toUpperCase()}
          </TerminalText>
          {subtitle && (
            <TerminalText dim size={11}>{subtitle}</TerminalText>
          )}
        </View>
        {rightAction}
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  content: {
    flex: 1,
  },
});
