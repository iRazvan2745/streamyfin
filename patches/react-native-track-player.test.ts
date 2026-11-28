import { readFileSync } from "node:fs";
import path from "node:path";

// Pins the iOS hunk of patches/react-native-track-player@4.1.1.patch. With
// the default automatic policy, iOS pauses the AVPlayer as the app goes to
// the background when it takes the item for video, so music showed paused on
// the lock screen. setupAVPlayer runs again for every recreated player, so
// the policy has to be set there.
const wrapper = readFileSync(
  path.join(
    path.dirname(require.resolve("react-native-track-player/package.json")),
    "ios/SwiftAudioEx/Sources/SwiftAudioEx/AVPlayerWrapper/AVPlayerWrapper.swift",
  ),
  "utf8",
);

it("keeps the music AVPlayer playing in the background", () => {
  const setup = wrapper.slice(
    wrapper.indexOf("private func setupAVPlayer()"),
    wrapper.indexOf("private func applyAVPlayerRate()"),
  );
  expect(setup).toContain(
    "avPlayer.audiovisualBackgroundPlaybackPolicy = .continuesIfPossible",
  );
});
