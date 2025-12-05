import Link from "next/link";

async function fetchNews() {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

  const res = await fetch(`${base}/api/news`, { next: { revalidate: 300 } });
  if (!res.ok) {
    return { articles: [], error: `Failed to load news (${res.status})` };
  }
  return res.json();
}

export default async function NewsPage() {
  const { articles = [], error } = await fetchNews();

  return (
    <div className="p-6 flex justify-center">
  <div className="max-w-5xl w-full">
    <h1 className="text-3xl font-bold mb-6 text-white text-center">
      Football News
    </h1>

    {error ? (
      <div className="text-red-500 text-center">{error}</div>
    ) : articles.length === 0 ? (
      <div className="text-white text-center">No news available right now.</div>
    ) : (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 place-items-center">
        {articles.map((a) => (
          <article
            key={a.id}
            className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-5 w-full max-w-md 
                       hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-pointer"
          >
            {a.image && (
              <img
                src={a.image}
                alt={a.headline}
                className="w-full h-48 object-cover rounded-xl"
              />
            )}

            <div className="flex flex-col gap-3 mt-3">
              <h2 className="text-xl font-semibold text-gray-900">{a.headline}</h2>

              {a.description && (
                <p className="text-sm text-gray-700 line-clamp-3">
                  {a.description}
                </p>
              )}

              <div className="text-xs text-gray-500 flex gap-2">
                <span>{a.source}</span>
                {a.published && (
                  <span>• {new Date(a.published).toLocaleDateString()}</span>
                )}
              </div>

              <Link
                href={a.link}
                className="text-indigo-600 text-sm font-medium hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
    )}
  </div>
</div>


  );
}

