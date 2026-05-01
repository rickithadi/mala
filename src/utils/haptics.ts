import * as Haptics from 'expo-haptics';

export const triggerLightHaptic = () =>
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export const triggerUndoHaptic = () =>
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);

export const triggerMilestoneHaptic = async () => {
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  await new Promise(r => setTimeout(r, 80));
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
};

export const triggerCelebratoryHaptic = async () => {
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  await new Promise(r => setTimeout(r, 60));
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  await new Promise(r => setTimeout(r, 60));
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  await new Promise(r => setTimeout(r, 120));
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};
