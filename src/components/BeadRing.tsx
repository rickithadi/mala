import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { BEAD_COUNT, MILESTONES, COLORS } from '../constants';

const SIZE = 280;
const CENTER = SIZE / 2;
const RADIUS = 122;
const BEAD_SIZE = 5;

interface Props {
  count: number;
}

function BeadRing({ count }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: BEAD_COUNT }, (_, i) => {
        const angle = (i / BEAD_COUNT) * 2 * Math.PI - Math.PI / 2;
        const x = CENTER + RADIUS * Math.cos(angle) - BEAD_SIZE / 2;
        const y = CENTER + RADIUS * Math.sin(angle) - BEAD_SIZE / 2;
        const isActive = i < count;
        const isMilestone = isActive && (MILESTONES as readonly number[]).includes(i + 1);

        return (
          <View
            key={i}
            style={[
              styles.bead,
              {
                left: x,
                top: y,
                backgroundColor: isMilestone
                  ? COLORS.beadMilestone
                  : isActive
                  ? COLORS.beadActive
                  : COLORS.beadInactive,
                opacity: isActive ? 1 : 0.5,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SIZE,
    height: SIZE,
    position: 'relative',
  },
  bead: {
    position: 'absolute',
    width: BEAD_SIZE,
    height: BEAD_SIZE,
    borderRadius: BEAD_SIZE / 2,
  },
});

export default memo(BeadRing);
