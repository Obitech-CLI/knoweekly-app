import { getBlogs } from "@/app/lib/blogs";
import { Blog } from "./Blog";
import "./blogs.css";
import { RetryButton } from "../components/Retry";
import { Countries } from "../components/Countries";
import { ClipLoader } from "react-spinners";
import { Search } from "./Search";

export type storyType = {
  storyid: number;
  headline: string;
  description: string;
  source: string;
  source_url: string;
};

export type newsType = {
  id: number;
  created_at: string;
  country: string;
  stories: storyType[];
};

type Type = {
  news?: newsType[];
  error?: string;
  today?: boolean;
};

export async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{
    country?: string;
    search?: string;
    selectedDate?: string;
  }>;
}) {
  const { country, search, selectedDate } = await searchParams;
  const res: Type = await getBlogs(country, search, selectedDate);

  return (
    <div className="blogs">
      <Search />
      {Countries.map((c) => (
        <div
          key={c.id}
          style={{
            order: c.country === country ? "-1" : "",
            display: c.country === country ? "flex" : "none",
          }}
          className="heading"
        >
          {c.country === country && (
            <div>
              <div>{c.country === country && c.flag}</div>
              <h1>{c.country === country && c.country}</h1>
            </div>
          )}
        </div>
      ))}
      {!res.today && country ? (
        <div className="today">
          <div>
            <h3>Latest news discoveries are being prepared</h3>

            <ClipLoader color="var(--bg-txt)" />
            <p>preparing news...</p>
          </div>
          <h2>
            Explore the latest published stories while we prepare recent
            discoveries
          </h2>
        </div>
      ) : null}
      {res.news && (
        <>
          {search && res.news.length ? (
            <h3 className="match">
              Found {res.news.length} match for search "{search}"
            </h3>
          ) : null}
          {res.news.length > 0 && (
            <>
              {res.news.map((news) => (
                <div key={news.id} className="blog">
                  {news.stories.map((story) => (
                    <Blog
                      key={story.storyid + news.id}
                      story={story}
                      news={news}
                    />
                  ))}
                </div>
              ))}
            </>
          )}
        </>
      )}

      {res.error && (
        <div className="error">
          <p>{res.error}</p>
          <RetryButton />
        </div>
      )}
    </div>
  );
}
