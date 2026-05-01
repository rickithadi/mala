import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

interface Props {
  completedMalas: number;
}

export default function MalaCount({ completedMalas }: Props) {
  if (completedMalas === 0) return null;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>× {completedMalas}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.beadInactive,
  },
  text: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textLight,
    letterSpacing: 1,
  },
});
