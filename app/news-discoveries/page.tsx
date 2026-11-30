import { Suspense } from "react";
import { Blogs } from "./Blogs";
import "./blogs.css";
import { ClipLoader } from "react-spinners";
import SelectCountries from "../components/Nav";
import { Search } from "./Search";
import LoadingSkeleton from "./Skeleton";
import { Countries } from "../components/Countries";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    country?: string;
    search?: string;
    selectedDate?: string;
    page?: string;
  }>;
}) {
  const { country } = await searchParams;
  return (
    <main className="blogs">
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

      <SelectCountries pcountry={country ? country : ""} />
      <Search />

      <Suspense fallback={<LoadingSkeleton />}>
        <Blogs searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
