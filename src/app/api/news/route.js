import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Use NewsAPI.org with sports category
    const apiKey = process.env.NEWS_API_KEY;
    
   
    // Try NewsAPI.org for real news
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?category=sports&language=en&apiKey=${apiKey}`,
      { next: { revalidate: 300 } }
    );

  

    const data = await res.json();

    // Normalize articles from NewsAPI
    const articles = (data?.articles || [])
      .filter((a) => a.title && a.url)
      .map((a, idx) => ({
        id: a.url || `article-${idx}`,
        headline: a.title,
        description: a.description || a.content?.substring(0, 150),
        link: a.url,
        image: a.urlToImage,
        published: a.publishedAt,
        source: a.source?.name || "News",
      }));

    return NextResponse.json({ articles });
  } catch (err) {
    console.error("News API error:", err);
    // Return mock data on any error
    return NextResponse.json({ 
      articles: [
        {
          id: "error-1",
          headline: "Football News",
          description: "Unable to fetch live news at the moment. Please try again later.",
          link: "#",
          image: null,
          published: new Date().toISOString(),
          source: "FootLive",
        }
      ] 
    });
  }
}
