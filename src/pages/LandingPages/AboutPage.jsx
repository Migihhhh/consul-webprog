import Button from "../../components/Button";

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-12 max-w-[1440px] mx-auto px-6 py-12 bg-zinc-950 text-zinc-100 min-h-screen">
      {/* Bio Section */}
      <section className="grid lg:grid-cols-[1fr_1.5fr] gap-12 items-start mt-10">
        {/* Your Photo */}
        <div className="sticky top-24 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 aspect-[4/5] bg-zinc-900 flex items-center justify-center">
          {/* Replace this with your actual image file path */}
          <img
            src="/my-photo.jpg"
            alt="Miggy Consul"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>

        <div>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">
            About Me
          </p>
          <h1 className="text-5xl font-black text-white tracking-tight mb-8">
            Miggy Consul
          </h1>

          <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
            <p>
              Editing isn't just a job for me it's a decade-long evolution. I
              started back when I was 16, tinkering with Windows Movie Maker,
              before moving through the ranks of Sony Vegas and eventually
              landing on Adobe Premiere Pro.
            </p>
            <p>
              My passion is simple:{" "}
              <strong>
                creating videos that people actually want to watch.
              </strong>{" "}
              Whether it's the high-octane energy of a montage or the nuanced
              narrative of a documentary, I focus on the rhythm and flow that
              keeps an audience glued to the screen.
            </p>
            <p>
              From League, Valorant, and CS:GO montages in my early days to my
              current focus on Long Form Videos and Shorts, my editing style has
              grown up, but the thrill of the "perfect cut" remains the same.
            </p>
          </div>

          {/* Skills / Toolset */}
          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <p className="text-white font-bold text-lg">10+ Years</p>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">
                Premiere Pro Experience
              </p>
            </div>
            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <p className="text-white font-bold text-lg">Creative Suite</p>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">
                Photoshop & Design
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline / Journey */}
      <section className="py-12 border-t border-zinc-900">
        <h2 className="text-2xl font-bold text-white mb-10 text-center">
          The Evolution
        </h2>
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {[
            {
              era: "The Beginning",
              tool: "Windows Movie Maker",
              desc: "The spark that started it all.",
            },
            {
              era: "The Growth",
              tool: "Sony Vegas",
              desc: "Learning the craft of montages.",
            },
            {
              era: "The Pro Stage",
              tool: "Premiere Pro",
              desc: "A decade of professional cuts.",
            },
          ].map((item, idx) => (
            <div key={idx} className="flex-1 border-l-2 border-zinc-800 pl-6">
              <p className="text-blue-400 font-bold text-sm uppercase">
                {item.era}
              </p>
              <h3 className="text-white font-black text-xl mt-1">
                {item.tool}
              </h3>
              <p className="text-zinc-500 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
