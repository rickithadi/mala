import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import { useMalaCounter } from './src/hooks/useMalaCounter';
import BeadRing from './src/components/BeadRing';
import CountDisplay from './src/components/CountDisplay';
import MalaCount from './src/components/MalaCount';
import CompletionOverlay from './src/components/CompletionOverlay';
import { COLORS } from './src/constants';

export default function App() {
  const { count, completedMalas, isCompleted, isLoading, increment, decrement, resetForNextMala } =
    useMalaCounter();

  const tap = Gesture.Tap()
    .runOnJS(true)
    .onEnd(() => increment());

  const swipeDown = Gesture.Pan()
    .runOnJS(true)
    .onEnd(e => {
      if (e.translationY > 60 && e.velocityY > 200) decrement();
    });

  const combined = Gesture.Simultaneous(tap, swipeDown);

  if (isLoading) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={COLORS.textLight} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <MalaCount completedMalas={completedMalas} />
        <GestureDetector gesture={combined}>
          <View style={styles.screen} pointerEvents={isCompleted ? 'none' : 'auto'}>
            <BeadRing count={count} />
            <CountDisplay count={count} />
          </View>
        </GestureDetector>
      </SafeAreaView>
      <CompletionOverlay
        visible={isCompleted}
        completedMalas={completedMalas + 1}
        onNextMala={resetForNextMala}
      />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safe: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
