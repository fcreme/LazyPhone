import React, { useState } from 'react';
import { View, ScrollView, TextInput, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Send, CircleDot } from 'lucide-react-native';
import { TerminalText } from '../../../src/components/ui/TerminalText';
import { Badge } from '../../../src/components/ui/Badge';
import { LoadingSpinner } from '../../../src/components/ui/LoadingSpinner';
import { ErrorView } from '../../../src/components/ui/ErrorView';
import { colors } from '../../../src/theme/colors';
import { useSingleQuery, useGitHubQuery } from '../../../src/hooks/useGitHubQuery';
import { getIssue, getIssueComments, createComment, updateIssueState } from '../../../src/api/issues';
import { formatRelativeTime } from '../../../src/utils/formatters';
import type { IssueComment } from '../../../src/types/github';

export default function IssueDetailScreen() {
  const { number, owner, name } = useLocalSearchParams<{ number: string; owner: string; name: string }>();
  const router = useRouter();
  const [comment, setComment] = useState('');

  const issueNum = parseInt(number!, 10);

  const { data: issue, isLoading, error, refetch } = useSingleQuery(
    `issue:${owner}/${name}:${number}`,
    () => getIssue(owner!, name!, issueNum),
    { enabled: !!owner && !!name && !!number }
  );

  const { data: comments, refetch: refetchComments } = useGitHubQuery<IssueComment>(
    `issue-comments:${owner}/${name}:${number}`,
    (page) => getIssueComments(owner!, name!, issueNum, page),
    { enabled: !!owner && !!name && !!number }
  );

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      await createComment(owner!, name!, issueNum, comment);
      setComment('');
      refetchComments();
    } catch (err) {
      Alert.alert('Error', 'Failed to post comment');
    }
  };

  const toggleState = async () => {
    if (!issue) return;
    const newState = issue.state === 'open' ? 'closed' : 'open';
    try {
      await updateIssueState(owner!, name!, issueNum, newState);
      refetch();
    } catch (err) {
      Alert.alert('Error', `Failed to ${newState === 'closed' ? 'close' : 'reopen'} issue`);
    }
  };

  if (error) return <ErrorView message={error} onRetry={refetch} />;
  if (isLoading || !issue) return <LoadingSpinner fullScreen />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <TerminalText bold size={14} numberOfLines={1} style={{ flex: 1 }}>
          #{issue.number} {issue.title}
        </TerminalText>
        <Badge
          label={issue.state === 'open' ? 'Open' : 'Closed'}
          variant={issue.state === 'open' ? 'open' : 'closed'}
        />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.issueBody}>
          <View style={styles.issueMeta}>
            <TerminalText dim size={12}>
              {issue.user.login} opened {formatRelativeTime(issue.created_at)}
            </TerminalText>
          </View>
          {issue.labels.length > 0 && (
            <View style={styles.labels}>
              {issue.labels.map((label) => (
                <Badge key={label.id} label={label.name} color={`#${label.color}`} />
              ))}
            </View>
          )}
          {issue.body && (
            <TerminalText size={13} style={styles.bodyText}>{issue.body}</TerminalText>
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
        <TouchableOpacity style={styles.stateButton} onPress={toggleState}>
          <CircleDot size={14} color={issue.state === 'open' ? colors.red : colors.green} />
          <TerminalText size={12} color={issue.state === 'open' ? colors.red : colors.green}>
            {issue.state === 'open' ? 'Close' : 'Reopen'}
          </TerminalText>
        </TouchableOpacity>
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
  issueBody: { padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 8 },
  issueMeta: { gap: 4 },
  labels: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  bodyText: { lineHeight: 20, marginTop: 4 },
  commentItem: {
    padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 6,
  },
  commentHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  commentAvatar: { width: 20, height: 20, borderRadius: 10 },
  commentBox: {
    borderTopWidth: 1, borderTopColor: colors.border, padding: 8, gap: 8,
  },
  stateButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingVertical: 8, borderRadius: 4, borderWidth: 1, borderColor: colors.border,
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
});
