import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LockscreenPage } from "../pages/LockscreenPage";
import { MainPage } from "../pages/MainPage";
import { AspectRatioWrapper } from "../components/layout/AspectRatioWrapper";

export function App() {
  return (
    <BrowserRouter>
      <AspectRatioWrapper>
        <Routes>
          <Route path="/" element={<LockscreenPage />} />
          <Route path="/main" element={<MainPage />} />
        </Routes>
      </AspectRatioWrapper>
    </BrowserRouter>
  );
}
