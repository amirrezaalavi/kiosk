import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLayout } from "../api/layout.api";
import type { LayoutConfig } from "../types/layout";

import { LockscreenBackground } from "../components/lockscreen/LockscreenBackground";
import { LockscreenOverlay } from "../components/lockscreen/LockscreenOverlay";
import { ScreenFade } from "../components/layout/ScreenFade";
import { FadeScaleTransition } from "../components/layout/FadeScaleTransition";

export function LockscreenPage() {
  const [layout, setLayout] = useState<LayoutConfig | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getLayout().then(setLayout).catch(console.error);
  }, []);

  function handleStart() {
    setIsVisible(false);

    // Navigate after animation finishes
    setTimeout(() => {
      navigate("/main");
    }, 400);
  }

  if (!layout) {
    return <div style={{ color: "white" }}>Loading…</div>;
  }

  return (
    <FadeScaleTransition active={isVisible} durationMs={400}>
      <div style={container}>
        <LockscreenBackground
          videoUrl={layout.lockscreen.backgroundVideoUrl}
        />

        <ScreenFade heightPct={30} />

        <LockscreenOverlay onStart={handleStart} />
      </div>
    </FadeScaleTransition>
  );
}

const container: React.CSSProperties = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden"
};
