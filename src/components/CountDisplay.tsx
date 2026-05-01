import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BEAD_COUNT, COLORS } from '../constants';

interface Props {
  count: number;
}

export default function CountDisplay({ count }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.count}>{count}</Text>
      <View style={styles.divider} />
      <Text style={styles.label}>{BEAD_COUNT}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 32,
  },
  count: {
    fontSize: 96,
    fontWeight: '200',
    color: COLORS.text,
    lineHeight: 100,
    letterSpacing: -2,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: COLORS.beadInactive,
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.textLight,
    letterSpacing: 2,
  },
});
