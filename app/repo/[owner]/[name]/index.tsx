import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { GitBranch, GitCommit, Eye, Star, GitFork, AlertCircle, GitPullRequest } from 'lucide-react-native';
import { PanelSwitcher } from '../../../../src/components/panels/PanelSwitcher';
import { Panel } from '../../../../src/components/panels/Panel';
import { CommitItem } from '../../../../src/components/repo/CommitItem';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { colors } from '../../../../src/theme/colors';
import { useRepoStore } from '../../../../src/stores/useRepoStore';
import { useGitHubQuery, useSingleQuery } from '../../../../src/hooks/useGitHubQuery';
import { getCommits } from '../../../../src/api/commits';
import { formatNumber } from '../../../../src/utils/formatters';
import type { Commit } from '../../../../src/types/github';

function StatRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <View style={statStyles.row}>
      {icon}
      <TerminalText dim size={12}>{label}</TerminalText>
      <TerminalText size={12} color={colors.cyan}>{value}</TerminalText>
    </View>
  );
}

const statStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4, paddingHorizontal: 12 },
});

export default function RepoOverview() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const { currentRepo, currentBranch, branches } = useRepoStore();

  const { data: commits, isLoading: commitsLoading } = useGitHubQuery<Commit>(
    `commits:${owner}/${name}:${currentBranch}`,
    (page) => getCommits(owner!, name!, currentBranch || undefined, page),
    { enabled: !!owner && !!name && !!currentBranch }
  );

  const statusPanel = (
    <Panel title="Status" subtitle={currentRepo?.default_branch}>
      {currentRepo ? (
        <View style={styles.statusContent}>
          {currentRepo.description && (
            <TerminalText dim size={12} style={styles.description}>
              {currentRepo.description}
            </TerminalText>
          )}
          <StatRow icon={<Star size={14} color={colors.yellow} />} label="Stars" value={formatNumber(currentRepo.stargazers_count)} />
          <StatRow icon={<GitFork size={14} color={colors.muted} />} label="Forks" value={formatNumber(currentRepo.forks_count)} />
          <StatRow icon={<Eye size={14} color={colors.muted} />} label="Watchers" value={formatNumber(currentRepo.watchers_count)} />
          <StatRow icon={<AlertCircle size={14} color={colors.green} />} label="Issues" value={formatNumber(currentRepo.open_issues_count)} />
          <StatRow icon={<GitBranch size={14} color={colors.cyan} />} label="Branches" value={branches.length.toString()} />
        </View>
      ) : (
        <LoadingSpinner />
      )}
    </Panel>
  );

  const commitsPanel = (
    <Panel title="Commits" subtitle={currentBranch || ''}>
      {commitsLoading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={commits?.slice(0, 20) || []}
          keyExtractor={(item) => item.sha}
          renderItem={({ item }) => (
            <CommitItem
              commit={item}
              onPress={() => router.push(`/repo/commit/${item.sha}?owner=${owner}&name=${name}`)}
            />
          )}
        />
      )}
    </Panel>
  );

  const tabs = [
    { key: 'status', title: 'Status', content: statusPanel },
    { key: 'commits', title: 'Commits', content: commitsPanel },
  ];

  return (
    <View style={styles.container}>
      <PanelSwitcher tabs={tabs} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statusContent: {
    padding: 8,
    gap: 4,
  },
  description: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
