import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { ProductsPage } from './pages/ProductsPage';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';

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
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
