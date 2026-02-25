import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { GitBranch, ChevronDown, Check } from 'lucide-react-native';
import { TerminalText } from '../ui/TerminalText';
import { SearchBar } from '../ui/SearchBar';
import { colors } from '../../theme/colors';
import type { Branch } from '../../types/github';

interface BranchSelectorProps {
  branches: Branch[];
  currentBranch: string;
  onSelect: (branch: string) => void;
}

export function BranchSelector({ branches, currentBranch, onSelect }: BranchSelectorProps) {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = branches.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <TouchableOpacity style={styles.button} onPress={() => setVisible(true)}>
        <GitBranch size={14} color={colors.cyan} />
        <TerminalText size={12} color={colors.cyan} numberOfLines={1}>
          {currentBranch}
        </TerminalText>
        <ChevronDown size={12} color={colors.cyan} />
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <TerminalText bold color={colors.text}>Switch Branch</TerminalText>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <TerminalText color={colors.muted}>Close</TerminalText>
              </TouchableOpacity>
            </View>
            <View style={styles.searchWrapper}>
              <SearchBar value={search} onChangeText={setSearch} placeholder="Filter branches..." />
            </View>
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.branchItem}
                  onPress={() => { onSelect(item.name); setVisible(false); setSearch(''); }}
                >
                  <TerminalText
                    size={13}
                    color={item.name === currentBranch ? colors.cyan : colors.text}
                  >
                    {item.name}
                  </TerminalText>
                  {item.name === currentBranch && <Check size={14} color={colors.cyan} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    maxWidth: 200,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.bg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '70%',
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchWrapper: {
    padding: 12,
  },
  branchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
