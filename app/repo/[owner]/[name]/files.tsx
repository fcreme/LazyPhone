import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { FileTree } from '../../../../src/components/repo/FileTree';
import { TerminalText } from '../../../../src/components/ui/TerminalText';
import { LoadingSpinner } from '../../../../src/components/ui/LoadingSpinner';
import { ErrorView } from '../../../../src/components/ui/ErrorView';
import { colors } from '../../../../src/theme/colors';
import { useRepoStore } from '../../../../src/stores/useRepoStore';
import { useGitHubQuery } from '../../../../src/hooks/useGitHubQuery';
import { getContents } from '../../../../src/api/contents';
import type { ContentItem } from '../../../../src/types/github';

export default function FilesScreen() {
  const { owner, name } = useLocalSearchParams<{ owner: string; name: string }>();
  const router = useRouter();
  const currentBranch = useRepoStore((s) => s.currentBranch);
  const [currentPath, setCurrentPath] = useState('');

  const { data: items, isLoading, error, refetch } = useGitHubQuery<ContentItem>(
    `contents:${owner}/${name}:${currentBranch}:${currentPath}`,
    () => getContents(owner!, name!, currentPath, currentBranch || undefined),
    { enabled: !!owner && !!name }
  );

  const pathParts = currentPath ? currentPath.split('/') : [];

  const handleItemPress = (item: ContentItem) => {
    if (item.type === 'dir') {
      setCurrentPath(item.path);
    } else {
      router.push(`/repo/file?owner=${owner}&name=${name}&path=${item.path}&branch=${currentBranch}`);
    }
  };

  const navigateToPath = (index: number) => {
    if (index < 0) {
      setCurrentPath('');
    } else {
      setCurrentPath(pathParts.slice(0, index + 1).join('/'));
    }
  };

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <View style={styles.breadcrumb}>
        <TouchableOpacity onPress={() => navigateToPath(-1)}>
          <TerminalText size={12} color={colors.cyan}>{name}</TerminalText>
        </TouchableOpacity>
        {pathParts.map((part, idx) => (
          <React.Fragment key={idx}>
            <ChevronRight size={12} color={colors.muted} />
            <TouchableOpacity onPress={() => navigateToPath(idx)}>
              <TerminalText size={12} color={idx === pathParts.length - 1 ? colors.text : colors.cyan}>
                {part}
              </TerminalText>
            </TouchableOpacity>
          </React.Fragment>
        ))}
      </View>
      <FileTree items={items || []} onItemPress={handleItemPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  breadcrumb: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 8,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    flexWrap: 'wrap',
  },
});
