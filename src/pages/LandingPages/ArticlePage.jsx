import { useParams } from "react-router-dom";
import Button from "../../components/Button";

import articles from "../../assets/styles/article-content";

function ArticlePage() {
  const { name } = useParams();
  const article = articles.find((article) => article.name === name);

  if (!article) {
    return (
      <div className="flex w-full flex-col gap-6 min-h-[70vh] justify-center items-center bg-zinc-950">
        <section className="border-y border-zinc-800 bg-zinc-900/20 px-4 py-16 w-full">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase">
              Article Not Found
            </h1>
            <p className="mt-4 text-zinc-500 font-medium">
              The project frame you're looking for was not found in the
              sequence.
            </p>
            <Button to="/article" variant="secondary" classname="mt-10">
              Back to Articles
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 bg-zinc-950 min-h-screen">
      <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 border border-zinc-800 shadow-2xl">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      <header className="mb-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-600">
          Project Deep Dive
        </span>
        <h1 className="text-5xl font-black text-white tracking-tighter mt-2 uppercase">
          {article.title}
        </h1>
      </header>

      <div className="space-y-8">
        {article.content.map((paragraph, index) => (
          <p
            key={index}
            className="text-zinc-400 text-lg leading-relaxed font-medium"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-zinc-900">
        <Button to="/article" variant="primary">
          ← Back to Articles
        </Button>
      </div>
    </div>
  );
}

export default ArticlePage;
