import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { ProductsPage } from './pages/ProductsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ProductsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
