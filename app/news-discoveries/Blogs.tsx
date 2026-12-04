import { getBlogs } from "@/app/lib/blogs";
import { Blog } from "./Blog";
import { Search } from "./Search";
import { Pagination } from "./Pagination";
import SelectCountries from "../components/Nav";
import { RetryButton } from "../components/Retry";
import { Countries } from "../components/Countries";

export type blogType = {
  id: number;
  created_at: string;
  country: string;
  headline: string;
  description: string;
  source: string;
  source_link: string;
  image: string;
};

type Type = {
  blogs?: blogType[];
  error?: string;
};

export async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{
    country?: string;
    search?: string;
    selectedDate?: string;
    page?: string;
  }>;
}) {
  const { country, search, selectedDate, page } = await searchParams;
  const res: Type = await getBlogs(country, search, selectedDate, page);

  return (
    <div className="blogs">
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
      {res.blogs && (
        <>
          {res.blogs.length > 0 && (
            <div className="blog">
              {res.blogs.map((blog) => (
                <Blog key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </>
      )}

      {res.error && (
        <div className="error">
          <p>{res.error}</p>
          <RetryButton />
        </div>
      )}

      <Pagination />
    </div>
  );
}
