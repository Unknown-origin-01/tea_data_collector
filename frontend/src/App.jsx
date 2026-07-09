import { Routes, Route } from "react-router-dom";

import CameraPage from "./pages/CameraPage";
import GalleryPage from "./pages/GalleryPage";
import SamplePage from "./pages/SamplePage";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <Routes>
            <Route path="/" element={<CameraPage />} />

            <Route path="/gallery" element={<GalleryPage />} />

            <Route path="/sample/:id" element={<SamplePage />} />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;