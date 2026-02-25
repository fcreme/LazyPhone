import React from 'react';
import { View, ScrollView, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { TouchableOpacity } from 'react-native';
import { TerminalText } from '../../../src/components/ui/TerminalText';
import { DiffView } from '../../../src/components/repo/DiffView';
import { LoadingSpinner } from '../../../src/components/ui/LoadingSpinner';
import { ErrorView } from '../../../src/components/ui/ErrorView';
import { colors } from '../../../src/theme/colors';
import { useSingleQuery } from '../../../src/hooks/useGitHubQuery';
import { getCommit } from '../../../src/api/commits';
import { abbreviateSha, formatRelativeTime } from '../../../src/utils/formatters';
import { parseDiff } from '../../../src/utils/diffParser';

export default function CommitDetailScreen() {
  const { sha, owner, name } = useLocalSearchParams<{ sha: string; owner: string; name: string }>();
  const router = useRouter();

  const { data: commit, isLoading, error, refetch } = useSingleQuery(
    `commit:${owner}/${name}:${sha}`,
    () => getCommit(owner!, name!, sha!),
    { enabled: !!owner && !!name && !!sha }
  );

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading || !commit) return <LoadingSpinner fullScreen />;

  const diffFiles = (commit.files || []).map((file) => {
    const parsed = file.patch ? parseDiff(`diff --git a/${file.filename} b/${file.filename}\n${file.patch}`) : [];
    return parsed[0] || {
      oldPath: file.previous_filename || file.filename,
      newPath: file.filename,
      hunks: [],
      additions: file.additions,
      deletions: file.deletions,
      status: file.status as 'added' | 'removed' | 'modified' | 'renamed',
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TerminalText bold size={14}>Commit {abbreviateSha(commit.sha)}</TerminalText>
      </View>
      <ScrollView style={styles.scrollView}>
        <View style={styles.commitInfo}>
          <TerminalText size={14} bold>{commit.commit.message}</TerminalText>
          <View style={styles.meta}>
            <TerminalText dim size={12}>
              {commit.commit.author.name} committed {formatRelativeTime(commit.commit.author.date)}
            </TerminalText>
            <TerminalText size={11} color={colors.cyan}>{commit.sha}</TerminalText>
          </View>
          {commit.stats && (
            <View style={styles.stats}>
              <TerminalText size={12} color={colors.green}>+{commit.stats.additions}</TerminalText>
              <TerminalText size={12} color={colors.red}>-{commit.stats.deletions}</TerminalText>
              <TerminalText dim size={12}>{commit.files?.length || 0} files changed</TerminalText>
            </View>
          )}
        </View>
        {diffFiles.map((file, index) => (
          <View key={index} style={styles.diffWrapper}>
            <DiffView file={file} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 12, paddingVertical: 8,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  backButton: { padding: 4 },
  scrollView: { flex: 1 },
  commitInfo: {
    padding: 12, gap: 8,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  meta: { gap: 4 },
  stats: { flexDirection: 'row', gap: 12 },
  diffWrapper: { padding: 8 },
});
