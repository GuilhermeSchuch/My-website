import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// Pages
import { HomePage, JadaErrorPage } from "@pages/index";

// Components
import { Header } from "./components";

const AppRouter = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:title" element={<HomePage />} />
          <Route path="/project/Jada-Mod-Manager/:code" element={<JadaErrorPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default AppRouter;
