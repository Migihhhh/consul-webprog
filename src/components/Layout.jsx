// src/components/Layout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";

const Layout = () => {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <Navbar />
            <main className="pb-16 pt-20">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;