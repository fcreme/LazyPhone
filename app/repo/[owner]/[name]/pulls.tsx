import React, { useState } from 'react';
import { View, FlatList, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PullRequestCard } from '../../../../src/components/repo/PullRequestCard';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { EmptyState } from '../../../../src/components/ui/EmptyState';
import { ErrorView } from '../../../../src/components/ui/ErrorView';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { colors } from '../../../../src/theme/colors';
import { useGitHubQuery } from '../../../../src/hooks/useGitHubQuery';
import { getPullRequests } from '../../../../src/api/pulls';
import type { PullRequest } from '../../../../src/types/github';

const FILTERS = ['open', 'closed', 'all'] as const;

export default function PullsScreen() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const [filter, setFilter] = useState<string>('open');

  const { data: pulls, isLoading, error, refetch, fetchMore, hasMore } = useGitHubQuery<PullRequest>(
    `pulls:${owner}/${name}:${filter}`,
    (page) => getPullRequests(owner!, name!, filter, page),
    { enabled: !!owner && !!name, paginated: true }
  );

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterTab, filter === f && styles.activeFilter]}
            onPress={() => setFilter(f)}
          >
            <TerminalText size={11} color={filter === f ? colors.cyan : colors.muted}>
              {f.toUpperCase()}
            </TerminalText>
          </TouchableOpacity>
        ))}
      </View>
      {error ? (
        <ErrorView message={error} onRetry={refetch} />
      ) : isLoading && !pulls ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={pulls || []}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PullRequestCard
              pr={item}
              onPress={() => router.push(`/repo/pull/${item.number}?owner=${owner}&name=${name}`)}
            />
          )}
          refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} tintColor={colors.cyan} />}
          onEndReached={() => hasMore && fetchMore()}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<EmptyState title="No pull requests" />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  filters: {
    flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  filterTab: {
    flex: 1, alignItems: 'center', paddingVertical: 8,
    borderBottomWidth: 2, borderBottomColor: 'transparent',
  },
  activeFilter: { borderBottomColor: colors.cyan },
});
