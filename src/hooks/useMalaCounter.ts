import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BEAD_COUNT, MILESTONES, STORAGE_KEY } from '../constants';
import {
  triggerLightHaptic,
  triggerUndoHaptic,
  triggerMilestoneHaptic,
  triggerCelebratoryHaptic,
} from '../utils/haptics';
import { useBellSound } from './useBellSound';

interface MalaSession {
  count: number;
  completedMalas: number;
  lastUpdated: string;
}

export interface MalaCounterState {
  count: number;
  completedMalas: number;
  isCompleted: boolean;
  isLoading: boolean;
  increment: () => void;
  decrement: () => void;
  resetForNextMala: () => void;
}

const persist = (data: { count: number; completedMalas: number }) => {
  const session: MalaSession = { ...data, lastUpdated: new Date().toISOString() };
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session));
};

export function useMalaCounter(): MalaCounterState {
  const [count, setCount] = useState(0);
  const [completedMalas, setCompletedMalas] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { playBell } = useBellSound();

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(raw => {
        if (raw) {
          const saved: MalaSession = JSON.parse(raw);
          setCount(saved.count);
          setCompletedMalas(saved.completedMalas);
          if (saved.count === BEAD_COUNT) setIsCompleted(true);
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const increment = () => {
    if (isCompleted) return;
    const newCount = count + 1;

    if (newCount === BEAD_COUNT) {
      setCount(newCount);
      setIsCompleted(true);
      triggerCelebratoryHaptic();
      playBell();
      persist({ count: newCount, completedMalas });
    } else if ((MILESTONES as readonly number[]).includes(newCount)) {
      setCount(newCount);
      triggerMilestoneHaptic();
      persist({ count: newCount, completedMalas });
    } else {
      setCount(newCount);
      triggerLightHaptic();
      persist({ count: newCount, completedMalas });
    }
  };

  const decrement = () => {
    if (isCompleted) return;
    if (count === 0) return;
    const newCount = count - 1;
    setCount(newCount);
    triggerUndoHaptic();
    persist({ count: newCount, completedMalas });
  };

  const resetForNextMala = () => {
    const newCompleted = completedMalas + 1;
    setCount(0);
    setCompletedMalas(newCompleted);
    setIsCompleted(false);
    persist({ count: 0, completedMalas: newCompleted });
  };

  return { count, completedMalas, isCompleted, isLoading, increment, decrement, resetForNextMala };
}
