import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Painel from './pages/Painel.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Carros from './pages/Carros.jsx';
import Motos from './pages/Motos.jsx';
import MarcasRoupa from './pages/MarcasRoupa.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Tudo daqui pra baixo exige estar logado. */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Painel />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/carros" element={<Carros />} />
          <Route path="/motos" element={<Motos />} />
          <Route path="/marcas-roupa" element={<MarcasRoupa />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
