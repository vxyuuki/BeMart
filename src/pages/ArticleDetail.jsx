import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";

function ArticleDetail() {
  const { slug } = useParams();

  const article = useMemo(
    () => articles.find((a) => a.slug === slug),
    [slug]
  );

  if (!article) {
    return (
      <section className="bg-[#ECECEC] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-semibold text-gray-900">Artikel tidak ditemukan</h1>
          <p className="mt-4 text-gray-700">
            Artikel yang kamu cari tidak tersedia.
          </p>
          <Link
            to="/artikel"
            className="inline-flex mt-6 text-[#1f547a] font-semibold hover:underline"
          >
            Kembali ke daftar artikel
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#ECECEC] py-14 sm:py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link
            to="/artikel"
            className="text-[#1f547a] font-semibold hover:underline"
          >
            ← Kembali ke Artikel
          </Link>

          <div className="mt-4 text-sm text-gray-600">
            {article.date} • {article.author}
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
          {article.title}
        </h1>

        {article.excerpt ? (
          <p className="mt-4 text-gray-700 leading-relaxed">
            {article.excerpt}
          </p>
        ) : null}

        {article.tags?.length ? (
          <div className="flex flex-wrap gap-2 mt-5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-[#eef3f4] text-[#1f547a]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <article className="mt-8 bg-white rounded-2xl p-7 shadow-md">
          <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">
            {article.content?.map((block, idx) => {
              if (typeof block !== "string") {
                return (
                  <p key={idx} className="text-gray-800 leading-relaxed">
                    {String(block)}
                  </p>
                );
              }

              // Heading support:
              // "## Judul" => <h2>
              // "### Subjudul" => <h3>
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={idx}
                    className="mt-6 mb-2 text-xl font-bold text-gray-900"
                  >
                    {block.replace(/^##\s+/, "")}
                  </h2>
                );
              }

              if (block.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    className="mt-5 mb-2 text-lg font-semibold text-gray-900"
                  >
                    {block.replace(/^###\s+/, "")}
                  </h3>
                );
              }

              return (
                <p key={idx} className="text-gray-800 leading-relaxed">
                  {block}
                </p>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}

export default ArticleDetail;
