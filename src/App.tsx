import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import ChatPage from "./pages/ChatPage";
import UploadPage from "./pages/UploadPage";
// import WorkflowPage from "./pages/WorkflowPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<ChatPage />} />
          <Route path="/upload" element={<UploadPage />} />
          {/* <Route path="/workflow" element={<WorkflowPage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
