import { getBlogs } from "@/app/lib/blogs";
import { ManageBlog } from "./ManageBlog";
import { Search } from "./Search";
import { RetryButton } from "@/app/components/Retry";
import { Countries } from "@/app/components/Countries";
import { ClipLoader } from "react-spinners";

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
            <h2>Today's news discoveries are being prepared</h2>

            <ClipLoader color="var(--bg-txt)" />
            <p>preparing news...</p>
          </div>
          <h3>
            Explore the latest published stories while we prepare todays
            discoveries
          </h3>
        </div>
      ) : null}
      {res.blogs && (
        <>
          {res.blogs.length > 0 && (
            <div className="blog">
              {res.blogs.map((blog) => (
                <ManageBlog key={blog.id} blog={blog} />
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
    </div>
  );
}
