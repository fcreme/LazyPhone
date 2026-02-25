import React from 'react';
import { View, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Folder, FileText, ChevronRight } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { colors } from '../../theme/colors';
import { formatFileSize } from '../../utils/formatters';
import type { ContentItem } from '../../types/github';

interface FileTreeProps {
  items: ContentItem[];
  onItemPress: (item: ContentItem) => void;
}

function getFileIcon(item: ContentItem) {
  if (item.type === 'dir') {
    return <Folder size={16} color={colors.cyan} />;
  }
  return <FileText size={16} color={colors.muted} />;
}

export function FileTree({ items, onItemPress }: FileTreeProps) {
  const sorted = [...items].sort((a, b) => {
    if (a.type === 'dir' && b.type !== 'dir') return -1;
    if (a.type !== 'dir' && b.type === 'dir') return 1;
    return a.name.localeCompare(b.name);
  });

  return (
    <FlatList
      data={sorted}
      keyExtractor={(item) => item.sha}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => onItemPress(item)} activeOpacity={0.7}>
          <View style={styles.itemLeft}>
            {getFileIcon(item)}
            <TerminalText size={13} color={item.type === 'dir' ? colors.cyan : colors.text}>
              {item.name}
            </TerminalText>
          </View>
          <View style={styles.itemRight}>
            {item.type === 'file' && (
              <TerminalText dim size={11}>{formatFileSize(item.size)}</TerminalText>
            )}
            {item.type === 'dir' && <ChevronRight size={14} color={colors.muted} />}
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
