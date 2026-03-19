import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 w-full flex flex-col pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
