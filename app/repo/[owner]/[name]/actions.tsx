import React from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ActionRunCard } from '../../../../src/components/repo/ActionRunCard';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { EmptyState } from '../../../../src/components/ui/EmptyState';
import { ErrorView } from '../../../../src/components/ui/ErrorView';
import { colors } from '../../../../src/theme/colors';
import { useSingleQuery } from '../../../../src/hooks/useGitHubQuery';
import { getWorkflowRuns } from '../../../../src/api/actions';
import type { WorkflowRun } from '../../../../src/types/github';

export default function ActionsScreen() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();

  const { data, isLoading, error, refetch } = useSingleQuery(
    `actions:${owner}/${name}`,
    () => getWorkflowRuns(owner!, name!),
    { enabled: !!owner && !!name }
  );

  const runs = data?.workflow_runs || [];

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <FlatList
        data={runs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ActionRunCard run={item} onPress={() => {}} />
        )}
        refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} tintColor={colors.cyan} />}
        ListEmptyComponent={<EmptyState title="No workflow runs" message="This repo may not have GitHub Actions configured" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
});
