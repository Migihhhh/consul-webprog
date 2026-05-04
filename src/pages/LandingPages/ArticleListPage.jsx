import { Link } from "react-router-dom";
import articles from "../../assets/styles/article-content";

const ArticleListPage = () => {
  return (
    <div className="mx-auto max-w-[1440px] px-6 py-12">
      <section className="mb-16">
        <h1 className="text-4xl font-black tracking-tighter text-white sm:text-6xl uppercase">
          Editing Experience
        </h1>
      </section>

      {/* Simple Card Grid with Images */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <Link
            key={index}
            to={`/article/${article.name}`}
            className="group flex flex-col bg-zinc-900/30 border border-zinc-800 rounded-3xl overflow-hidden transition-all hover:border-zinc-500 hover:scale-[1.02]"
          >
            {/* Image Thumbnail */}
            <div className="aspect-video w-full overflow-hidden border-b border-zinc-800">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="p-6">
              <span className="text-[10px] font-bold tracking-widest text-zinc-600 uppercase">
                Series 0{index + 1}
              </span>
              <h2 className="mt-2 text-xl font-bold text-white group-hover:text-zinc-300 transition-colors">
                {article.title}
              </h2>
              <p className="mt-3 text-sm text-zinc-500 line-clamp-2">
                {article.content[0]}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ArticleListPage;
