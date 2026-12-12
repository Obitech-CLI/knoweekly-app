import { Suspense } from "react";
import { Blogs } from "./Blogs";
import "./blogs.css";
import SelectCountries from "../components/Nav";
import { Search } from "./Search";
import LoadingSkeleton from "./Skeleton";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    country?: string;
    search?: string;
    selectedDate?: string;
  }>;
}) {
  const { country } = await searchParams;
  return (
    <main className="blogs">
      <SelectCountries pcountry={country ? country : ""} />

      <Suspense fallback={<LoadingSkeleton />}>
        <Blogs searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
