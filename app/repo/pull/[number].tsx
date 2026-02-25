import React, { useState } from 'react';
import { View, ScrollView, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, GitMerge, Send } from 'lucide-react-native';
import { TerminalText } from '../../../src/components/ui/TerminalText';
import { Badge } from '../../../src/components/ui/Badge';
import { DiffView } from '../../../src/components/repo/DiffView';
import { LoadingSpinner } from '../../../src/components/ui/LoadingSpinner';
import { ErrorView } from '../../../src/components/ui/ErrorView';
import { colors } from '../../../src/theme/colors';
import { useSingleQuery } from '../../../src/hooks/useGitHubQuery';
import { useGitHubQuery } from '../../../src/hooks/useGitHubQuery';
import { getPullRequest, getPullRequestFiles, getPullRequestComments, mergePullRequest } from '../../../src/api/pulls';
import { createComment } from '../../../src/api/issues';
import { formatRelativeTime } from '../../../src/utils/formatters';
import { parseDiff } from '../../../src/utils/diffParser';
import type { IssueComment, CommitFile } from '../../../src/types/github';

export default function PullDetailScreen() {
  const { number, owner, name } = useLocalSearchParams<{ number: string; owner: string; name: string }>();
  const router = useRouter();
  const [comment, setComment] = useState('');
  const [activeTab, setActiveTab] = useState<'conversation' | 'files'>('conversation');

  const prNum = parseInt(number!, 10);

  const { data: pr, isLoading, error, refetch } = useSingleQuery(
    `pr:${owner}/${name}:${number}`,
    () => getPullRequest(owner!, name!, prNum),
    { enabled: !!owner && !!name && !!number }
  );

  const { data: comments, refetch: refetchComments } = useGitHubQuery<IssueComment>(
    `pr-comments:${owner}/${name}:${number}`,
    (page) => getPullRequestComments(owner!, name!, prNum, page),
    { enabled: !!owner && !!name && !!number }
  );

  const { data: files } = useSingleQuery(
    `pr-files:${owner}/${name}:${number}`,
    () => getPullRequestFiles(owner!, name!, prNum),
    { enabled: !!owner && !!name && !!number }
  );

  const handleMerge = () => {
    Alert.alert('Merge PR', 'Choose merge method', [
      { text: 'Merge', onPress: () => doMerge('merge') },
      { text: 'Squash', onPress: () => doMerge('squash') },
      { text: 'Rebase', onPress: () => doMerge('rebase') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const doMerge = async (method: 'merge' | 'squash' | 'rebase') => {
    try {
      await mergePullRequest(owner!, name!, prNum, method);
      refetch();
    } catch (err) {
      Alert.alert('Error', 'Failed to merge PR');
    }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      await createComment(owner!, name!, prNum, comment);
      setComment('');
      refetchComments();
    } catch (err) {
      Alert.alert('Error', 'Failed to post comment');
    }
  };

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading || !pr) return <LoadingSpinner fullScreen />;

  const status = pr.merged ? 'merged' : pr.state === 'closed' ? 'closed' : pr.draft ? 'draft' : 'open';

  const diffFiles = (files || []).map((file: CommitFile) => {
    const parsed = file.patch ? parseDiff(`diff --git a/${file.filename} b/${file.filename}\n${file.patch}`) : [];
    return parsed[0] || {
      oldPath: file.previous_filename || file.filename, newPath: file.filename,
      hunks: [], additions: file.additions, deletions: file.deletions,
      status: file.status as 'added' | 'removed' | 'modified' | 'renamed',
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TerminalText bold size={14} numberOfLines={1} style={{ flex: 1 }}>
          #{pr.number} {pr.title}
        </TerminalText>
        <Badge label={status} variant={status as any} />
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'conversation' && styles.activeTab]}
          onPress={() => setActiveTab('conversation')}
        >
          <TerminalText size={11} color={activeTab === 'conversation' ? colors.cyan : colors.muted}>
            CONVERSATION
          </TerminalText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'files' && styles.activeTab]}
          onPress={() => setActiveTab('files')}
        >
          <TerminalText size={11} color={activeTab === 'files' ? colors.cyan : colors.muted}>
            FILES ({files?.length || 0})
          </TerminalText>
        </TouchableOpacity>
      </View>

      {activeTab === 'conversation' ? (
        <>
          <ScrollView style={styles.scrollView}>
            <View style={styles.prBody}>
              <View style={styles.prMeta}>
                <TerminalText dim size={12}>
                  {pr.user.login} wants to merge {pr.head.ref} into {pr.base.ref}
                </TerminalText>
                <TerminalText dim size={11}>{formatRelativeTime(pr.created_at)}</TerminalText>
              </View>
              {pr.body && (
                <TerminalText size={13} style={styles.bodyText}>{pr.body}</TerminalText>
              )}
            </View>
            {(comments || []).map((c: IssueComment) => (
              <View key={c.id} style={styles.commentItem}>
                <View style={styles.commentHeader}>
                  <Image source={{ uri: c.user.avatar_url }} style={styles.commentAvatar} />
                  <TerminalText size={12} bold>{c.user.login}</TerminalText>
                  <TerminalText dim size={11}>{formatRelativeTime(c.created_at)}</TerminalText>
                </View>
                <TerminalText size={12}>{c.body}</TerminalText>
              </View>
            ))}
          </ScrollView>

          <View style={styles.commentBox}>
            {pr.state === 'open' && !pr.merged && (
              <TouchableOpacity style={styles.mergeButton} onPress={handleMerge}>
                <GitMerge size={14} color={colors.bg} />
                <TerminalText size={12} bold color={colors.bg}>Merge</TerminalText>
              </TouchableOpacity>
            )}
            <View style={styles.inputRow}>
              <TextInput
                style={styles.commentInput}
                value={comment}
                onChangeText={setComment}
                placeholder="Add a comment..."
                placeholderTextColor={colors.muted}
                multiline
              />
              <TouchableOpacity onPress={handleComment} disabled={!comment.trim()}>
                <Send size={20} color={comment.trim() ? colors.cyan : colors.muted} />
              </TouchableOpacity>
            </View>
          </View>
        </>
      ) : (
        <ScrollView>
          {diffFiles.map((file, index) => (
            <View key={index} style={styles.diffWrapper}>
              <DiffView file={file} />
            </View>
          ))}
        </ScrollView>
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
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: {
    flex: 1, alignItems: 'center', paddingVertical: 8,
    borderBottomWidth: 2, borderBottomColor: 'transparent',
  },
  activeTab: { borderBottomColor: colors.cyan },
  scrollView: { flex: 1 },
  prBody: { padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  prMeta: { gap: 4, marginBottom: 8 },
  bodyText: { lineHeight: 20 },
  commentItem: {
    padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 6,
  },
  commentHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  commentAvatar: { width: 20, height: 20, borderRadius: 10 },
  commentBox: {
    borderTopWidth: 1, borderTopColor: colors.border, padding: 8, gap: 8,
  },
  mergeButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: colors.green, paddingVertical: 8, borderRadius: 4,
  },
  inputRow: {
    flexDirection: 'row', alignItems: 'flex-end', gap: 8,
    backgroundColor: colors.surface, borderRadius: 6, padding: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  commentInput: {
    flex: 1, color: colors.text, fontFamily: 'JetBrainsMono',
    fontSize: 13, maxHeight: 80, padding: 0,
  },
  diffWrapper: { padding: 8 },
});
