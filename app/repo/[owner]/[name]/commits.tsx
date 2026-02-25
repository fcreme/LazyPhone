import React from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CommitItem } from '../../../../src/components/repo/CommitItem';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { EmptyState } from '../../../../src/components/ui/EmptyState';
import { ErrorView } from '../../../../src/components/ui/ErrorView';
import { colors } from '../../../../src/theme/colors';
import { useRepoStore } from '../../../../src/stores/useRepoStore';
import { useGitHubQuery } from '../../../../src/hooks/useGitHubQuery';
import { getCommits } from '../../../../src/api/commits';
import type { Commit } from '../../../../src/types/github';

export default function CommitsScreen() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const currentBranch = useRepoStore((s) => s.currentBranch);

  const { data: commits, isLoading, error, refetch, fetchMore, hasMore } = useGitHubQuery<Commit>(
    `commits:${owner}/${name}:${currentBranch}`,
    (page) => getCommits(owner!, name!, currentBranch || undefined, page),
    { enabled: !!owner && !!name, paginated: true }
  );

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading && !commits) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <FlatList
        data={commits || []}
        keyExtractor={(item) => item.sha}
        renderItem={({ item }) => (
          <CommitItem
            commit={item}
            onPress={() => router.push(`/repo/commit/${item.sha}?owner=${owner}&name=${name}`)}
          />
        )}
        refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} tintColor={colors.cyan} />}
        onEndReached={() => hasMore && fetchMore()}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={<EmptyState title="No commits" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
});
