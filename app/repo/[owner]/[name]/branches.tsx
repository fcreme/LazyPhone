import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { GitBranch, Shield } from 'lucide-react-native';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { colors } from '../../../../src/theme/colors';
import { useRepoStore } from '../../../../src/stores/useRepoStore';
import { abbreviateSha } from '../../../../src/utils/formatters';

export default function BranchesScreen() {
  const { branches, currentBranch, setCurrentBranch } = useRepoStore();

  if (!branches.length) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <FlatList
        data={branches}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={[styles.item, item.name === currentBranch && styles.activeItem]}>
            <View style={styles.left}>
              <GitBranch size={14} color={item.name === currentBranch ? colors.cyan : colors.muted} />
              <TerminalText
                size={13}
                color={item.name === currentBranch ? colors.cyan : colors.text}
                bold={item.name === currentBranch}
              >
                {item.name}
              </TerminalText>
              {item.protected && <Shield size={12} color={colors.yellow} />}
            </View>
            <TerminalText dim size={10}>{abbreviateSha(item.commit.sha)}</TerminalText>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  item: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  activeItem: { backgroundColor: colors.surface },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
