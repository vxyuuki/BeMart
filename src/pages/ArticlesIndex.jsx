import { Link } from "react-router-dom";
import { articles } from "../data/articles";

function ArticlesIndex() {
  return (
    <section className="bg-[#ECECEC] py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#1f547a] uppercase tracking-[4px] text-sm font-medium">
            Artikel
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold mt-3">
            Artikel & Panduan dari BeMart
          </h1>
          <p className="mt-4 text-gray-700">
            Baca tips, panduan, dan checklist untuk persiapan sekolah yang lebih
            rapi.
          </p>
        </div>

        <div className="grid gap-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all"
            >
              <div className="flex flex-col gap-3">
                <div className="text-sm text-gray-600">
                  {article.date} • {article.author}
                </div>

                <h2 className="text-2xl font-semibold leading-snug">
                  <Link
                    to={`/artikel/${article.slug}`}
                    className="hover:text-[#1f547a] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {article.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-[#eef3f4] text-[#1f547a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <Link
                    to={`/artikel/${article.slug}`}
                    className="inline-flex mt-2 items-center text-[#1f547a] font-semibold hover:underline"
                  >
                    Baca artikel
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArticlesIndex;
