import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';

interface FileViewerProps {
  content: string;
  filename: string;
  showLineNumbers?: boolean;
}

export function FileViewer({ content, filename, showLineNumbers = true }: FileViewerProps) {
  const lines = content.split('\n');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TerminalText size={12} color={colors.cyan}>{filename}</TerminalText>
        <TerminalText dim size={11}>{lines.length} lines</TerminalText>
      </View>
      <ScrollView style={styles.scrollView}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.codeContainer}>
            {lines.map((line, index) => (
              <View key={index} style={styles.line}>
                {showLineNumbers && (
                  <TerminalText dim size={12} style={styles.lineNumber}>
                    {(index + 1).toString()}
                  </TerminalText>
                )}
                <TerminalText size={12} style={styles.lineContent}>
                  {line || ' '}
                </TerminalText>
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  scrollView: {
    flex: 1,
  },
  codeContainer: {
    padding: 8,
  },
  line: {
    flexDirection: 'row',
    minHeight: 20,
  },
  lineNumber: {
    width: 40,
    textAlign: 'right',
    marginRight: 12,
  },
  lineContent: {
    flex: 1,
  },
});
