import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell } from 'lucide-react-native';
import { TerminalText } from '../../src/components/ui/TerminalText';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { colors } from '../../src/theme/colors';

export default function ActivityScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TerminalText bold size={18} color={colors.green}>
          {'>'} Activity
        </TerminalText>
      </View>
      <EmptyState
        icon={<Bell size={40} color={colors.muted} />}
        title="No notifications"
        message="Activity and notifications will appear here"
      />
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
});
