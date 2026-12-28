import { getBlogs } from "@/app/lib/blogs";
import { Blog } from "./Blog";
import "./blogs.css";
import { RetryButton } from "../components/Retry";
import { Countries } from "../components/Countries";
import { Search } from "./Search";
import Image from "next/image";
import { storyType } from "../types/type";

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
    selectedDate?: string;
  }>;
}) {
  const { country, selectedDate } = await searchParams;
  const res: Type = await getBlogs(country, selectedDate);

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
              {c.country === country && (
                <>
                  {c.mFlag ? (
                    <Image src={c.mFlag} alt="" />
                  ) : (
                    <div>{c.flag}</div>
                  )}
                </>
              )}
              <h1>{c.country === country && c.country}</h1>
            </div>
          )}
        </div>
      ))}
      {res.today && country ? (
        <div className="today">
          <div>
            <h3>Latest news discoveries are being prepared</h3>
          </div>
          <h2>
            Explore the latest published stories while we prepare recent
            discoveries
          </h2>
        </div>
      ) : null}
      {res.news && (
        <>
          {res.news.length > 0 && (
            <>
              {res.news.map((news) => (
                <div key={news.id} className="blog">
                  <Blog
                    key={news.id}
                    stories={news.stories}
                    news={news}
                    today={res?.today}
                  />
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
