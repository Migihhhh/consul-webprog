import { Outlet, useLocation, Link } from "react-router-dom";

const AuthLayout = () => {
  const location = useLocation();
  const isSignIn = location.pathname.includes("signin");
  
  const bgImage = isSignIn ? "/timeline.jpg" : "/clients.jpg";

  return (
    <section className="min-h-screen bg-zinc-950 text-zinc-100 relative">
      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 z-50 flex items-center gap-2 group bg-zinc-950/50 backdrop-blur-md border border-zinc-800 px-4 py-2 rounded-full hover:bg-zinc-100 hover:text-zinc-950 transition-all duration-300"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-widest">Back to Home</span>
      </Link>

      <div className="grid min-h-screen w-full lg:grid-cols-[0.9fr_1.1fr]">
        {/* Form Side (Left) */}
        <main className="flex items-center bg-zinc-950 px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>

        {/* Decorative Side (Right) */}
        <div className="relative hidden lg:flex flex-col items-center justify-center bg-zinc-900 p-16 overflow-hidden border-l border-zinc-800">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src={bgImage} 
              alt="Auth Background" 
              className="w-full h-full object-cover opacity-20 grayscale transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-zinc-950 opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950 opacity-40" />
          </div>

          {/* Subtle Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-100/5 rounded-full blur-[120px]" />
          
          <div className="relative z-10 flex items-center justify-center rounded-[3rem] border border-zinc-800/50 bg-zinc-950/60 backdrop-blur-md p-12 shadow-2xl">
            <div className="relative aspect-square w-full max-w-[20rem] border-2 border-zinc-100/10 rounded-2xl overflow-hidden group shadow-inner">
               <img 
                src={bgImage} 
                alt="Auth Highlight" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-zinc-950/20" />
            </div>
          </div>

          <div className="mt-12 text-center z-10">
            <h2 className="text-2xl font-black tracking-tighter text-white">MIGGY CONSUL</h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mt-2">
              {isSignIn ? "Studio Access" : "Join the Studio"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
