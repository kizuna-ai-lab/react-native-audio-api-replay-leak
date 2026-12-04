# Native memory grows each time `<Audio>` plays to the end

Minimal reproduction for `react-native-audio-api` 1.0.2 (Expo SDK 58, React Native 0.88.1, New Architecture, Hermes).

The app has one `<Audio>` tag with a bundled 5-second WAV file (`assets/tone.wav`). The button plays it to the end 30 times in a row. After each end, `onEnded` calls `play()` again 300 ms later.

## Run

```sh
npm install
npx expo prebuild
npm run android   # release build: expo run:android --variant release
npm run ios       # release build: expo run:ios --configuration Release
```

If the Android release build stops at R8 with `OutOfMemoryError: Metaspace`, give Gradle more memory, for example `org.gradle.jvmargs=-Xmx4g -XX:MaxMetaspaceSize=1g` in `android/gradle.properties`.

## Measure (Android)

1. Start the app and wait a few seconds.
2. `adb shell dumpsys meminfo com.repro.rnaareplayleak | grep -E "Native Heap|TOTAL PSS"`
3. Tap **Play to the end 30 times** and wait until the counter shows 30 (about 3 minutes).
4. Run the same `dumpsys` command again.

Expected: the native heap stays about the same, because only one file is playing at any time.

Actual: the native heap grows by about 3 to 4 MB for each play to the end and does not go back down. On an Android emulator (release build) it went from 19.4 MB to 110.3 MB after 30 plays (TOTAL PSS 60.9 MB to 149.5 MB). A garbage collection during the run can take some of it back, but the growth continues.
