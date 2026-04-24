import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-zinc-900 bg-zinc-950 py-12 px-6">
      <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <p className="text-sm font-black text-white tracking-tighter">
            MIGGY
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            &copy; {new Date().getFullYear()} Post-Production
          </p>
        </div>

        <div className="flex gap-8">
          <a
            href="#"
            className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="#"
            className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
          >
            YouTube
          </a>
          <a
            href="#"
            className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
