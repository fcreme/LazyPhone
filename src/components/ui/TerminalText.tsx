import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface TerminalTextProps extends TextProps {
  color?: string;
  size?: number;
  bold?: boolean;
  dim?: boolean;
}

export function TerminalText({ color, size = 14, bold, dim, style, ...props }: TerminalTextProps) {
  return (
    <Text
      style={[
        styles.base,
        {
          color: dim ? colors.muted : (color || colors.text),
          fontSize: size,
          fontWeight: bold ? '700' : '400',
        },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: 'JetBrainsMono',
  },
});
