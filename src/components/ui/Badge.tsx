import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TerminalText } from './TerminalText';
import { colors } from '../../theme/colors';

type BadgeVariant = 'open' | 'closed' | 'merged' | 'draft' | 'success' | 'failure' | 'pending' | 'cancelled' | 'default';

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  open: { bg: 'rgba(63, 185, 80, 0.2)', text: colors.green },
  closed: { bg: 'rgba(248, 81, 73, 0.2)', text: colors.red },
  merged: { bg: 'rgba(188, 140, 255, 0.2)', text: colors.purple },
  draft: { bg: 'rgba(139, 148, 158, 0.2)', text: colors.muted },
  success: { bg: 'rgba(63, 185, 80, 0.2)', text: colors.green },
  failure: { bg: 'rgba(248, 81, 73, 0.2)', text: colors.red },
  pending: { bg: 'rgba(210, 153, 34, 0.2)', text: colors.yellow },
  cancelled: { bg: 'rgba(139, 148, 158, 0.2)', text: colors.muted },
  default: { bg: 'rgba(139, 148, 158, 0.2)', text: colors.muted },
};

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  color?: string;
}

export function Badge({ label, variant = 'default', color }: BadgeProps) {
  const scheme = variantColors[variant];
  return (
    <View style={[styles.badge, { backgroundColor: color ? `${color}33` : scheme.bg }]}>
      <TerminalText size={10} color={color || scheme.text}>
        {label}
      </TerminalText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
});
