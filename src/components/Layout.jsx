import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import Footer from "./Footer";

const Layout = () => {
  return (
    // min-h-screen and bg-zinc-950 ensures the whole page is black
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
