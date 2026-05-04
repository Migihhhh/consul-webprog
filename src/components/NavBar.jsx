import { NavLink, Link } from "react-router-dom";


const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Articles", to: "/article" },
];

const navLinkClassName = ({ isActive }) =>
  [
    "rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300",
    isActive
      ? "bg-zinc-100 text-zinc-950 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
      : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100",
  ].join(" ");

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-4 lg:px-12">
        {/* Play Button Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-950 transition-transform group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
          <div className="flex flex-col">
            <p className="text-lg font-black leading-none text-zinc-100 tracking-tight">
              MIGGY
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 mt-1">
              Post-Production
            </p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex bg-zinc-900/50 p-1.5 rounded-full border border-zinc-800">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClassName}>
              {link.label}
            </NavLink>
          ))}
          <div className="w-px h-6 bg-zinc-800 mx-1" />
          <Link
            to="/auth/signin"
            className="rounded-full bg-zinc-100 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-zinc-950 transition-all hover:bg-zinc-200"
          >
            Sign In
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
