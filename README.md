# Mala

A minimal Japa meditation counter for iOS and Android. Replaces physical mala beads — tap your screen 108 times to complete one mala.

## How it works

**Counting**
Tap anywhere on the screen to count one repetition of your mantra. The large number in the center shows your current count; the ring of 108 dots fills as you progress.

**Milestones**
At 27, 54, and 81 beads (quarter-mala intervals) you'll feel a distinct double-pulse haptic — a gentle reminder to pause and breathe without breaking your eyes-closed focus. The corresponding dots on the ring are highlighted in a warm brown.

**Completion**
At 108 a celebratory haptic plays and a bell sounds. A completion screen appears showing the fully-lit bead ring. Tap **Begin Next Mala** to reset and start the next round. A small `× N` badge in the top-right tracks how many malas you've completed in the session.

**Undo**
Made a mis-tap? Swipe down anywhere on the screen to subtract one count.

**Persistence**
Your count is saved after every tap. Close the app mid-session, come back later — your progress is right where you left it.

## Stack

- [Expo](https://expo.dev) (SDK 54, React Native)
- `expo-haptics` — haptic feedback
- `expo-audio` — bell sound at completion
- `@react-native-async-storage/async-storage` — session persistence
- `react-native-gesture-handler` — tap and swipe detection

## Getting started

```bash
npm install
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) on your device, or press `i` for iOS simulator / `a` for Android emulator.

> Haptic feedback requires a physical device — it does not fire in simulators.

## Bell sound

The included bell is a 432 Hz sine tone placeholder. Replace `assets/sounds/bell.mp3` with a real Tibetan singing bowl recording for a more authentic experience. [Freesound.org](https://freesound.org) has many CC0-licensed options — search "tibetan bowl".
