import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { ProductsPage } from './pages/ProductsPage';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';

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
        <div className="app-shell">
          <header className="app-header">
            <h1>Mini-shop</h1>
            <ThemeToggle />
          </header>
          <AppRoutes />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
