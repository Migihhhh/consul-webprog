import Button from '../components/Button';

const ArticlePage = () => {
  return (
    <div className="flex w-full flex-col gap-16 max-w-[1440px] mx-auto px-6 py-12">
      
      <section className="text-center">
        <h1 className="text-4xl font-black tracking-tighter sm:text-6xl text-white">
          Editing Experience
        </h1>
        <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
          A breakdown of my professional journey in post-production, from long-form storytelling to high-retention short-form content.
        </p>
      </section>

      <div className="grid gap-12 lg:grid-cols-1">
        
        {/* crime dynasty */}
        <article className="grid lg:grid-cols-2 gap-8 items-center bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
          <a 
            href="https://www.youtube.com/watch?v=x7-bJeV5-cY&t=25s" 
            target="_blank" 
            rel="noopener noreferrer"
            className="rounded-2xl overflow-hidden aspect-video shadow-2xl border border-zinc-700 group relative"
          >
            <img 
              src="https://static01.nyt.com/images/2023/04/20/opinion/15Weinman/15Weinman-articleLarge.jpg?quality=75&auto=webp&disable=upscale" 
              alt="True Crime Editing" 
              className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40">
                <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold border border-white/20">View Channel</span>
            </div>
          </a>
          <div>
            <div className="flex items-center gap-2 mb-4 text-zinc-500 font-bold text-[10px] uppercase tracking-widest">
                <span className="bg-red-900/30 text-red-400 px-2 py-1 rounded">Long Form</span>
                <span>•</span>
                <span>True Crime Channel</span>
            </div>
            <a 
                href="https://www.youtube.com/@crimedynasty" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-3xl font-bold text-white mb-4 hover:text-red-400 transition-colors inline-block"
            >
                Mastering the Slow Burn
            </a>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Working for a True Crime YouTuber required a deep understanding of psychological pacing. Unlike fast-paced vlogs, these 40+ minute videos rely on atmosphere. I focused on weaving stock footage, archival photos, and original scores to maintain tension and keep viewers engaged.
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-500 mb-6">
                <li>• Documentary Pacing</li>
                <li>• Audio Restoration</li>
                <li>• Narrative Flow</li>
                <li>• Visual Archiving</li>
            </ul>
          </div>
        </article>

        {/* the sesh */}
        <article className="grid lg:grid-cols-2 gap-8 items-center bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
          <a 
            href="https://www.youtube.com/shorts/hGCiX5sr1M4" 
            target="_blank" 
            rel="noopener noreferrer"
            className="lg:order-2 rounded-2xl overflow-hidden aspect-[9/16] max-w-[300px] mx-auto shadow-2xl border border-zinc-700 group relative"
          >
             <img 
              src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop" 
              alt="Short Form Content" 
              className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40">
                <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold border border-white/20">View Work</span>
            </div>
          </a>
          <div className="lg:order-1">
            <div className="flex items-center gap-2 mb-4 text-zinc-500 font-bold text-[10px] uppercase tracking-widest">
                <span className="bg-blue-900/30 text-blue-400 px-2 py-1 rounded">Short Form</span>
                <span>•</span>
                <span>Social Media Client</span>
            </div>
            <a 
                href="https://www.youtube.com/shorts/hGCiX5sr1M4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-3xl font-bold text-white mb-4 hover:text-blue-400 transition-colors inline-block"
            >
                The First Three Seconds
            </a>
            <p className="text-zinc-400 leading-relaxed mb-6">
              In the world of TikTok and Reels, retention is everything. For my short-form client, I mastered the art of "the hook." I utilized dynamic typography, sound effects (SFX), and rapid-fire cuts to maximize viewer retention and ensure the message was delivered.
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-500">
                <li>• Motion Graphics</li>
                <li>• Hook Design</li>
                <li>• 9:16 Optimization</li>
                <li>• Dynamic Subtitles</li>
            </ul>
          </div>
        </article>

        {/* dagdag lang lmao */}
        <article className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-12 rounded-3xl border border-zinc-700 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-4">The Next Chapter</p>
            <h2 className="text-4xl font-black text-white mb-6">Future Roadmaps</h2>
            <div className="max-w-3xl mx-auto space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                    My goal is to bridge the gap between technical hardware and creative storytelling. I am currently building a high-end dedicated editing workstation to handle 4K RAW workflows and 3D integration.
                </p>
                <p>
                    In the coming year, I plan to expand into 2D game development cinematics—applying my editing rhythm to pixel-art action games, specifically focusing on melee combat "hit-stop" effects and assassination animations.
                </p>
            </div>
            <div className="mt-10">
                <Button to="/" variant="secondary">Back to Showreel</Button>
            </div>
        </article>

      </div>
    </div>
  );
};

export default ArticlePage;