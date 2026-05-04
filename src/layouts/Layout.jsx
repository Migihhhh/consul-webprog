import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pb-16 pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
