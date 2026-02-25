import React, { useState } from 'react';
import { View, FlatList, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IssueCard } from '../../../../src/components/repo/IssueCard';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { EmptyState } from '../../../../src/components/ui/EmptyState';
import { ErrorView } from '../../../../src/components/ui/ErrorView';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { colors } from '../../../../src/theme/colors';
import { useGitHubQuery } from '../../../../src/hooks/useGitHubQuery';
import { getIssues } from '../../../../src/api/issues';
import type { Issue } from '../../../../src/types/github';

const FILTERS = ['open', 'closed', 'all'] as const;

export default function IssuesScreen() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const [filter, setFilter] = useState<string>('open');

  const { data: issues, isLoading, error, refetch, fetchMore, hasMore } = useGitHubQuery<Issue>(
    `issues:${owner}/${name}:${filter}`,
    (page) => getIssues(owner!, name!, filter, page),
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
      ) : isLoading && !issues ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={issues || []}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <IssueCard
              issue={item}
              onPress={() => router.push(`/repo/issue/${item.number}?owner=${owner}&name=${name}`)}
            />
          )}
          refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} tintColor={colors.cyan} />}
          onEndReached={() => hasMore && fetchMore()}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<EmptyState title="No issues" />}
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
