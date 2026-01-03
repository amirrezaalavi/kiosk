import { VideoStage } from "../video/VideoStage";

export function MainContainer() {
  // Temporary hardcoded video for validation
  // This will later come from the movie picker state
  const demoVideo =
    "/media/movies/sample.mp4";

  return <VideoStage videoUrl={demoVideo} muted />;
}
