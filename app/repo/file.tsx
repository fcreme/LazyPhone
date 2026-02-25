import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { TouchableOpacity } from 'react-native';
import { FileViewer } from '../../src/components/repo/FileViewer';
import { TerminalText } from '../../src/components/ui/TerminalText';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { ErrorView } from '../../src/components/ui/ErrorView';
import { colors } from '../../src/theme/colors';
import { useSingleQuery } from '../../src/hooks/useGitHubQuery';
import { getFileContent, decodeContent } from '../../src/api/contents';

export default function FileScreen() {
  const { owner, name, path, branch } = useLocalSearchParams<{
    owner: string; name: string; path: string; branch: string;
  }>();
  const router = useRouter();

  const { data: file, isLoading, error, refetch } = useSingleQuery(
    `file:${owner}/${name}:${branch}:${path}`,
    () => getFileContent(owner!, name!, path!, branch || undefined),
    { enabled: !!owner && !!name && !!path }
  );

  const filename = path?.split('/').pop() || '';
  const content = file?.content ? decodeContent(file.content) : '';

  if (error) return <ErrorView message={error} onRetry={refetch} />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TerminalText bold size={14} numberOfLines={1} style={{ flex: 1 }}>
          {filename}
        </TerminalText>
      </View>
      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FileViewer content={content} filename={filename} />
      )}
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
});
