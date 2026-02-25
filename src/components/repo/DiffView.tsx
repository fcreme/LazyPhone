import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';
import type { DiffFile, DiffLine } from '../../utils/diffParser';

interface DiffViewProps {
  file: DiffFile;
  showLineNumbers?: boolean;
}

function getLineStyle(type: DiffLine['type']) {
  switch (type) {
    case 'add':
      return { bg: colors.diffAddBg, text: colors.diffAddText, prefix: '+' };
    case 'remove':
      return { bg: colors.diffRemoveBg, text: colors.diffRemoveText, prefix: '-' };
    case 'header':
      return { bg: colors.diffHunkBg, text: colors.diffHunkText, prefix: '' };
    default:
      return { bg: 'transparent', text: colors.text, prefix: ' ' };
  }
}

export function DiffView({ file, showLineNumbers = true }: DiffViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.fileHeader}>
        <TerminalText size={12} bold color={
          file.status === 'added' ? colors.green :
          file.status === 'removed' ? colors.red :
          colors.text
        }>
          {file.newPath}
        </TerminalText>
        <View style={styles.stats}>
          {file.additions > 0 && (
            <TerminalText size={11} color={colors.green}>+{file.additions}</TerminalText>
          )}
          {file.deletions > 0 && (
            <TerminalText size={11} color={colors.red}>-{file.deletions}</TerminalText>
          )}
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {file.hunks.map((hunk, hunkIdx) => (
            <View key={hunkIdx}>
              {hunk.lines.map((line, lineIdx) => {
                const style = getLineStyle(line.type);
                return (
                  <View key={lineIdx} style={[styles.line, { backgroundColor: style.bg }]}>
                    {showLineNumbers && line.type !== 'header' && (
                      <View style={styles.lineNumbers}>
                        <TerminalText size={10} dim style={styles.lineNum}>
                          {line.oldLineNumber?.toString() || ''}
                        </TerminalText>
                        <TerminalText size={10} dim style={styles.lineNum}>
                          {line.newLineNumber?.toString() || ''}
                        </TerminalText>
                      </View>
                    )}
                    <TerminalText size={12} color={style.text}>
                      {line.type === 'header' ? line.content : `${style.prefix}${line.content}`}
                    </TerminalText>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: 4,
  },
  fileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stats: {
    flexDirection: 'row',
    gap: 8,
  },
  line: {
    flexDirection: 'row',
    paddingHorizontal: 4,
    paddingVertical: 1,
    minHeight: 18,
  },
  lineNumbers: {
    flexDirection: 'row',
    width: 70,
    marginRight: 8,
  },
  lineNum: {
    width: 35,
    textAlign: 'right',
  },
});
