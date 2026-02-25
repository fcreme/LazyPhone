import React, { useState, useCallback } from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TerminalText } from '../../src/components/ui/TerminalText';
import { SearchBar } from '../../src/components/ui/SearchBar';
import { RepoCard } from '../../src/components/repo/RepoCard';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { ErrorView } from '../../src/components/ui/ErrorView';
import { colors } from '../../src/theme/colors';
import { useGitHubQuery } from '../../src/hooks/useGitHubQuery';
import { useDebounce } from '../../src/hooks/useDebounce';
import { getUserRepos } from '../../src/api/repos';
import type { Repository } from '../../src/types/github';

export default function ReposScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);

  const { data: repos, isLoading, error, refetch, fetchMore, hasMore } = useGitHubQuery<Repository>(
    'user-repos',
    (page) => getUserRepos(page, 'updated'),
    { paginated: true }
  );

  const filteredRepos = repos?.filter((repo) =>
    repo.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    repo.description?.toLowerCase().includes(debouncedSearch.toLowerCase())
  ) || [];

  const handleRepoPress = useCallback((repo: Repository) => {
    router.push(`/repo/${repo.owner.login}/${repo.name}`);
  }, [router]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TerminalText bold size={18} color={colors.green}>
          {'>'} Repositories
        </TerminalText>
      </View>
      <View style={styles.searchWrapper}>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Filter repos..." />
      </View>
      {error ? (
        <ErrorView message={error} onRetry={refetch} />
      ) : isLoading && !repos ? (
        <LoadingSpinner fullScreen message="Fetching repos..." />
      ) : (
        <FlatList
          data={filteredRepos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <RepoCard repo={item} onPress={() => handleRepoPress(item)} />
          )}
          refreshControl={
            <RefreshControl refreshing={false} onRefresh={refetch} tintColor={colors.cyan} />
          }
          onEndReached={() => hasMore && fetchMore()}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<EmptyState title="No repos found" message="Pull to refresh or adjust search" />}
          contentContainerStyle={filteredRepos.length === 0 ? styles.emptyList : undefined}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchWrapper: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  emptyList: {
    flex: 1,
  },
});
