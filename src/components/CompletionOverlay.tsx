import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { BEAD_COUNT, COLORS } from '../constants';
import BeadRing from './BeadRing';

interface Props {
  visible: boolean;
  completedMalas: number;
  onNextMala: () => void;
}

export default function CompletionOverlay({ visible, completedMalas, onNextMala }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  if (!visible && (opacity as any)._value === 0) return null;

  return (
    <Animated.View style={[styles.container, { opacity }]} pointerEvents={visible ? 'auto' : 'none'}>
      <BeadRing count={BEAD_COUNT} />
      <Text style={styles.title}>माला पूर्ण</Text>
      <Text style={styles.subtitle}>108 beads counted</Text>
      {completedMalas > 1 && (
        <Text style={styles.round}>Round {completedMalas}</Text>
      )}
      <TouchableOpacity style={styles.button} onPress={onNextMala} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Begin Next Mala</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: COLORS.text,
    marginTop: 24,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    letterSpacing: 2,
  },
  round: {
    fontSize: 13,
    color: COLORS.beadMilestone,
    letterSpacing: 1,
  },
  button: {
    marginTop: 32,
    paddingHorizontal: 32,
    paddingVertical: 14,
    backgroundColor: COLORS.text,
    borderRadius: 32,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.background,
    letterSpacing: 1,
  },
});
