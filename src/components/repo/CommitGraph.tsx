import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { colors } from '../../theme/colors';
import type { Commit } from '../../types/github';

interface CommitGraphProps {
  commits: Commit[];
  height?: number;
}

const NODE_RADIUS = 4;
const ROW_HEIGHT = 40;
const COL_WIDTH = 20;
const PADDING = 12;

export function CommitGraph({ commits, height }: CommitGraphProps) {
  const svgHeight = height || commits.length * ROW_HEIGHT;

  return (
    <View style={styles.container}>
      <Svg width={COL_WIDTH + PADDING * 2} height={svgHeight}>
        {commits.map((commit, index) => {
          const x = PADDING + COL_WIDTH / 2;
          const y = index * ROW_HEIGHT + ROW_HEIGHT / 2;
          const nextY = (index + 1) * ROW_HEIGHT + ROW_HEIGHT / 2;

          return (
            <React.Fragment key={commit.sha}>
              {index < commits.length - 1 && (
                <Line
                  x1={x} y1={y} x2={x} y2={nextY}
                  stroke={colors.green}
                  strokeWidth={2}
                />
              )}
              <Circle
                cx={x} cy={y} r={NODE_RADIUS}
                fill={colors.green}
                stroke={colors.bg}
                strokeWidth={1}
              />
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
});
