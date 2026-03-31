import Button from '../components/Button';

const HomePage = () => {
  return (
    <div className="flex w-full flex-col gap-12 max-w-[1440px] mx-auto px-4 py-8 bg-zinc-950 text-zinc-100 min-h-screen">
      
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 flex flex-col items-center text-center">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
          Video Editor • Colorist • Storyteller
        </p>
        <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-7xl tracking-tighter text-zinc-100">
          Shaping rhythm. <br/> Syncing frames.
        </h1>
        
        <div className="mt-12 relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-zinc-800 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop" 
              alt="Main Showreel Thumbnail" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
        </div>

        <div className="mt-20 w-full max-w-4xl border-y border-zinc-800 bg-zinc-900/30 py-10 rounded-2xl">
            <div className="grid grid-cols-3 gap-8 px-6 text-center">
                
                <div className="flex flex-col">
                    <span className="text-3xl font-black text-white">5+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mt-1">Happy Clients</span>
                </div>
                
                <div className="flex flex-col border-l border-r border-zinc-800">
                    <span className="text-3xl font-black text-white">26+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mt-1">Videos Crafted</span>
                </div>
                
                <div className="flex flex-col">
                    <span className="text-3xl font-black text-white">2.3K+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mt-1">Total Views</span>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;