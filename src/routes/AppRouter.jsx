import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProductosPage from "../features/producto/pages/ProductosPage";
import ProductoDetailPage from "../features/producto/pages/ProductoDetailPage";
import UsuariosPage from "../features/usuarios/pages/UsuariosPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/productos" />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/producto/:id" element={<ProductoDetailPage />} />
        <Route path="/usuarios" element={<UsuariosPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
