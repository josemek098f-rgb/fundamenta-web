import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { antdTheme } from './styles/theme';
import HomePage from './pages/HomePage';
import NosotrosPage from './pages/NosotrosPage';
import ProyectosPage from './pages/ProyectosPage';
import ContactoPage from './pages/ContactoPage';
import Layout from './components/layout/Layout';

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="nosotros" element={<NosotrosPage />} />
            <Route path="proyectos" element={<ProyectosPage />} />
            <Route path="contacto" element={<ContactoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
