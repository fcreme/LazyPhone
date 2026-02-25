import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface PanelLayoutProps {
  children: React.ReactNode;
}

export function PanelLayout({ children }: PanelLayoutProps) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 4,
    gap: 4,
  },
});
