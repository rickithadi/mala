import { useAudioPlayer } from 'expo-audio';

export function useBellSound() {
  const player = useAudioPlayer(require('../../assets/sounds/bell.mp3'));

  const playBell = () => {
    player.seekTo(0);
    player.play();
  };

  return { playBell };
}
