import type { MainVerticalLayout } from "../components/layout-v2/MainVerticalLayout";
import { MainContentRow } from "../components/layout-v2/MainContentRow";
import { BottomAdsRow } from "../components/layout-v2/BottomAdsRow";
import { ControlBarPlaceholder } from "../components/layout-v2/ControlBarPlaceholder";
import { VideoStagePlaceholder } from "../components/layout-v2/VideoStagePlaceholder";
import { AdBoxPlaceholder } from "../components/layout-v2/AdBoxPlaceholder";

export function MainPage() {
  return (
    <MainVerticalLayout
      main={
        <MainContentRow
          controls={<ControlBarPlaceholder />}
          video={<VideoStagePlaceholder />}
        />
      }
      bottom={
        <BottomAdsRow
          leftAd={<AdBoxPlaceholder label="AD A" />}
          rightAd={<AdBoxPlaceholder label="AD B" />}
        />
      }
    />
  );
}
