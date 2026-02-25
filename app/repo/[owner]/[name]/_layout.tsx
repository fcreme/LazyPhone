import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { TouchableOpacity } from 'react-native';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { BranchSelector } from '../../../../src/components/repo/BranchSelector';
import { colors } from '../../../../src/theme/colors';
import { useRepoStore } from '../../../../src/stores/useRepoStore';
import { useSingleQuery } from '../../../../src/hooks/useGitHubQuery';
import { getRepo } from '../../../../src/api/repos';
import { getBranches } from '../../../../src/api/branches';

export default function RepoLayout() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const { setCurrentRepo, setCurrentBranch, setBranches, branches, currentBranch, clear } = useRepoStore();

  const { data: repo } = useSingleQuery(
    `repo:${owner}/${name}`,
    () => getRepo(owner!, name!),
    { enabled: !!owner && !!name }
  );

  const { data: branchList } = useSingleQuery(
    `branches:${owner}/${name}`,
    () => getBranches(owner!, name!),
    { enabled: !!owner && !!name }
  );

  useEffect(() => {
    if (repo) setCurrentRepo(repo);
    return () => clear();
  }, [repo]);

  useEffect(() => {
    if (branchList) setBranches(branchList);
  }, [branchList]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <TerminalText size={11} dim>{owner}</TerminalText>
          <TerminalText size={14} bold color={colors.cyan}>{name}</TerminalText>
        </View>
        {currentBranch && branches.length > 0 && (
          <BranchSelector
            branches={branches}
            currentBranch={currentBranch}
            onSelect={setCurrentBranch}
          />
        )}
      </View>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'fade',
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 8,
  },
  backButton: {
    padding: 4,
  },
  headerInfo: {
    flex: 1,
  },
});
