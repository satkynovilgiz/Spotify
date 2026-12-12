import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/providers/AuthProvider";
import { MainLayout } from "@/layout/MainLayout";
import { HomePage } from "@/pages/home/HomePage";
import { AlbumPage } from "@/pages/album/AlbumPage";
import { ChatPage } from "@/pages/chat/ChatPage";
import { AdminPage } from "@/pages/admin/AdminPage";
import { AuthCallbackPage } from "@/pages/auth-callback/AuthCallbackPage";
import { NotFoundPage } from "@/pages/404/NotFoundPage";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/auth-callback" element={<AuthCallbackPage />} />

        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/albums/:albumId" element={<AlbumPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: "#181818", color: "#fff", border: "1px solid #2a2a2a" },
        }}
      />
    </AuthProvider>
  );
}

export default App;
