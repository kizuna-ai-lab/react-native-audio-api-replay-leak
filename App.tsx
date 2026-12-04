import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { Audio, type AudioTagHandle } from 'react-native-audio-api';

const REPLAYS = 30;

export default function App() {
  const audio = useRef<AudioTagHandle>(null);
  const left = useRef(0);
  const [ended, setEnded] = useState(0);

  const onEnded = () => {
    setEnded((n) => n + 1);
    if (left.current > 0) {
      left.current -= 1;
      // The tag makes its next source in the same 'ended' handling; play it a moment later.
      setTimeout(() => audio.current?.play(), 300);
    }
  };

  const start = () => {
    left.current = REPLAYS - 1;
    audio.current?.play();
  };

  return (
    <View style={styles.container}>
      <Audio ref={audio} source={require('./assets/tone.wav')} onEnded={onEnded} />
      <Text style={styles.count}>Played to the end: {ended}</Text>
      <Button title={`Play to the end ${REPLAYS} times`} onPress={start} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
  count: { fontSize: 20 },
});
