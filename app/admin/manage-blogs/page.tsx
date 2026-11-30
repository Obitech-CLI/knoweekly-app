import { Suspense } from "react";
import { Blogs } from "./Blogs";
import "./modify.css";
import { ClipLoader } from "react-spinners";
import { Admin } from "@/app/lib/admin";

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
  await Admin();
  return (
    <main>
      <h1>manage blogs</h1>
      <Suspense
        fallback={
          <div className="loading">
            <p>loading news...</p>
            <ClipLoader size={50} color="var(--bg-txt)" />
          </div>
        }
      >
        <Blogs searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
