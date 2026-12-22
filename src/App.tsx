import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthPage } from "./pages/AuthPages";
import { NuevaSeriePage } from "./pages/NuevaSeriePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SerieDetallePage } from "./pages/SerieDetallePage";
import { SeriesPage } from "./pages/SeriesPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<SeriesPage />} />
            <Route path="/series/:id" element={<SerieDetallePage />} />
            <Route path="/login" element={<AuthPage modo="login" />} />
            <Route path="/registro" element={<AuthPage modo="registro" />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/series/nueva" element={<NuevaSeriePage />} />
              <Route
                path="/series/:id/editar"
                element={<NuevaSeriePage modo="editar" />}
              />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
